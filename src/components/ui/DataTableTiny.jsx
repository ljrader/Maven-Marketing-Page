// DataTableTiny.jsx
// Reusable tiny data table component with Figma design styling
import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Tooltip,
  useTheme,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";

// Table color constants (light mode uses static values)
const LIGHT_COLORS = {
  chartTitle: grey[100],
  tableHeaderRow: grey[50],
  tableAltRow: grey[50],
  chartBackground: "#ffffff",
};

/**
 * DataTableTiny component
 * @param {Object} props
 * @param {Record<string, any>[]} props.data - Table data to display
 * @param {string} [props.title] - Optional table title displayed above the table
 * @param {boolean} [props.expandable] - Whether to show expand icon (from JSON 'expandable' property)
 * @param {Record<string, string>[]} [props.criteria] - Criteria data to display below the table (array of objects with key-value pairs)
 */
export const DataTableTiny = ({
  data,
  title,
  expandable = false,
  criteria = [],
}) => {
  // Get current color scheme (MUI v5: use palette.mode; defaults to 'light')
  const theme = useTheme();
  const mode = theme.palette?.mode || 'light';
  const isDark = mode === 'dark';
  const colors = isDark
    ? {
        chartTitle: theme.palette.background?.lighter ?? grey[900],
        tableHeaderRow: theme.palette.customColor?.black900 ?? '#111111',
        tableAltRow: theme.palette.customColor?.black900 ?? '#111111',
        chartBackground: '#000000',
      }
    : LIGHT_COLORS;
  
  // Debug: Log criteria data
  console.log("DataTableTiny criteria prop:", criteria);

  // Handle expand icon click
  const handleExpandClick = () => {
    console.log("Expand clicked");
    // TODO: Implement expand functionality
  };

  if (!data || data.length === 0) {
    return null;
  }

  // Extract table headers from first data row
  const headers = Object.keys(data[0]);

  // Logic to determine column alignment based on column name
  const getColumnAlignment = (columnName) => {
    const leftAlignColumns = ["Game Date", "Team", "Opponent", "Name", "Player"];
    return leftAlignColumns.indexOf(columnName) !== -1 ? "left" : "right";
  };

  return (
    <>
      {/* Chart Container - Figma Style */}
      <Box
        sx={{
          backgroundColor: colors.chartTitle,
          border: "1px solid",
          borderColor: theme.palette.border?.main || grey[300],
          borderRadius: 2,
          overflow: "hidden",
          mb: 1,
          display: "inline-flex",
          flexDirection: "column",
          minWidth: "280px",
          maxWidth: "100%",
        }}
      >
        {/* Chart Background Container */}
        <Box
          sx={{
            backgroundColor: colors.chartBackground,
          }}
        >
          {/* Title Row */}
          <Box
            sx={{
              backgroundColor: colors.chartTitle,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              px: 1.5,
              py: 0.75,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
              {title && (
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.7rem",
                  }}
                >
                  {title}
                </Typography>
              )}
            </Box>

            {/* Expand Icon - Only show if expandable is true */}
            {expandable && (
              <Tooltip title="Expand Table" arrow placement="bottom">
                <span>
                  <IconButton
                    size="small"
                    onClick={handleExpandClick}
                    sx={{
                      width: "20px",
                      height: "20px",
                      p: 0,
                    }}
                  >
                    <AspectRatioIcon sx={{ fontSize: "14px" }} />
                  </IconButton>
                </span>
              </Tooltip>
            )}
          </Box>

          {/* Table */}
          <TableContainer>
            <Table
              size="small"
              sx={{
                "& .MuiTableCell-root": {
                  borderBottom: "none",
                  fontSize: "0.65rem",
                  px: 1.5,
                  py: 0.25,
                },
                "& tbody .MuiTableCell-root": {
                  py: 0.5,
                },
              }}
            >
              {/* Table Header */}
              <TableHead
                sx={{
                  "& .MuiTableCell-root": {
                    borderTopLeftRadius: 2,
                    borderTopRightRadius: 2,
                  },
                  "& .MuiTableCell-root:first-of-type": {
                    borderTopLeftRadius: 2,
                  },
                  "& .MuiTableCell-root:last-of-type": {
                    borderTopRightRadius: 2,
                  },
                }}
              >
                <TableRow
                  sx={{
                    backgroundColor: colors.tableHeaderRow,
                    borderTop: "1px solid",
                    borderBottom: "1px solid",
                    borderColor: theme.palette.border?.main || grey[300],
                  }}
                >
                  {headers.map((key, index) => {
                    const formattedColumnName = key.charAt(0).toUpperCase() +
                      key.slice(1).replace(/([A-Z])/g, " $1");
                    
                    return (
                      <TableCell
                        key={key}
                        align={getColumnAlignment(formattedColumnName)}
                        sx={{
                          fontWeight: 600,
                          fontSize: "0.65rem",
                          lineHeight: "1.2rem",
                          whiteSpace: "nowrap",
                          ...(index > 0 && {
                            borderLeft: "1px solid",
                            borderColor: theme.palette.border?.main || grey[300],
                          }),
                        }}
                      >
                        {formattedColumnName}
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>

              {/* Table Body */}
              <TableBody>
                {data.map((row, rowIndex) => (
                  <TableRow
                    key={rowIndex}
                    sx={{
                      backgroundColor:
                        rowIndex % 2 === 1
                          ? colors.tableAltRow
                          : colors.chartBackground,
                      "&:last-child": {
                        "& td": {
                          pb: 0.5,
                        },
                        "& td:first-of-type": {
                          borderBottomLeftRadius: 2,
                        },
                        "& td:last-of-type": {
                          borderBottomRightRadius: 2,
                        },
                      },
                    }}
                  >
                    {headers.map((key, colIndex) => {
                      const formattedColumnName = key.charAt(0).toUpperCase() +
                        key.slice(1).replace(/([A-Z])/g, " $1");
                      
                      return (
                        <TableCell
                          key={key}
                          align={getColumnAlignment(formattedColumnName)}
                          sx={{
                            whiteSpace: "nowrap",
                            ...(colIndex > 0 && {
                              borderLeft: "1px solid",
                              borderColor: theme.palette.border?.main || grey[300],
                            }),
                          }}
                        >
                          <Typography 
                            variant="body2"
                            sx={{ fontSize: "0.65rem" }}
                          >
                            {row[key]}
                          </Typography>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      {/* Criteria Section - Below Table */}
      {criteria && criteria.length > 0 && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            py: 0.75,
            mb: 1,
          }}
        >
          {/* Criteria Label */}
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.65rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Criteria:
          </Typography>

          {/* Criteria Chips List */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.5,
              alignItems: "center",
              flex: 1,
            }}
          >
            {criteria.map((criteriaItem, index) => {
              // Extract the value from the object (ignoring the key)
              const keys = Object.keys(criteriaItem);
              const value = keys.length > 0 ? criteriaItem[keys[0]] : "";
              console.log(`Criteria item ${index}:`, criteriaItem, "Extracted value:", value);
              return (
                <Chip
                  key={index}
                  label={value}
                  size="small"
                  variant="outlined"
                  sx={{
                    fontSize: "0.65rem",
                    height: "20px",
                    "& .MuiChip-label": {
                      fontSize: "0.65rem",
                      padding: "0 8px",
                    },
                  }}
                />
              );
            })}
          </Box>
        </Box>
      )}
    </>
  );
};
