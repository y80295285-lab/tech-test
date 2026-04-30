import React from 'react';
import { Box, MenuItem, TextField, Button, InputAdornment } from '@mui/material';
import { AddCircleOutline as AddCircleOutlineIcon, CalendarToday as CalendarTodayIcon, KeyboardArrowDown as KeyboardArrowDownIcon } from '@mui/icons-material';

const FilterBar = ({ filters, onFilterChange }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      p: 1.5, 
      borderBottom: '1px solid #e0e0e0',
      backgroundColor: 'white',
      gap: 2,
      flexWrap: 'wrap',
      flexShrink: 0
    }}>
      <TextField
        select
        label="Name"
        defaultValue="All"
        size="small"
        sx={{ minWidth: 150, flex: { xs: '1 1 45%', sm: 'none' } }}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ IconComponent: KeyboardArrowDownIcon }}
      >
        <MenuItem value="All">All</MenuItem>
      </TextField>

      <TextField
        select
        label="Type"
        value={filters.type}
        onChange={(e) => onFilterChange('type', e.target.value)}
        size="small"
        sx={{ minWidth: 150, flex: { xs: '1 1 45%', sm: 'none' } }}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ IconComponent: KeyboardArrowDownIcon }}
        data-testid="filter-type"
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Job Type A">Job Type A</MenuItem>
        <MenuItem value="Job Type B">Job Type B</MenuItem>
      </TextField>

      <TextField
        select
        label="Status"
        value={filters.status}
        onChange={(e) => onFilterChange('status', e.target.value)}
        size="small"
        sx={{ minWidth: 150, flex: { xs: '1 1 45%', sm: 'none' } }}
        InputLabelProps={{ shrink: true }}
        SelectProps={{ IconComponent: KeyboardArrowDownIcon }}
        data-testid="filter-status"
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
        <MenuItem value="Running">Running</MenuItem>
      </TextField>

      <TextField
        placeholder="Start Date"
        size="small"
        sx={{ minWidth: 140, flex: { xs: '1 1 45%', sm: 'none' } }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <CalendarTodayIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        placeholder="End Date"
        size="small"
        sx={{ minWidth: 140, flex: { xs: '1 1 45%', sm: 'none' } }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <CalendarTodayIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
        }}
      />

      <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'block' } }} />

      <Button 
        variant="contained" 
        color="primary" 
        startIcon={<AddCircleOutlineIcon />}
        sx={{ 
          textTransform: 'none', 
          fontWeight: 'bold',
          px: 2,
          flex: { xs: '1 1 100%', md: 'none' }
        }}
      >
        New Job
      </Button>
    </Box>
  );
};

export default FilterBar;
