import React from 'react';
import { Box, Typography, IconButton, Paper, Tab, Tabs } from '@mui/material';
import { OpenInFull as OpenInFullIcon } from '@mui/icons-material';

const StatusTag = ({ status }) => {
  const isCompleted = status === 'completed' || status === 'COMPLETED' || status === 'Completed';
  return (
    <Box sx={{ 
      display: 'inline-block',
      border: isCompleted ? '1px solid' : '1px solid',
      borderColor: isCompleted ? 'success.main' : 'text.secondary',
      color: isCompleted ? 'success.main' : 'text.secondary',
      backgroundColor: isCompleted ? 'success.light' : 'transparent',
      borderRadius: '2px',
      px: 0.5,
      py: 0.1,
      fontSize: '0.7rem',
      textTransform: 'capitalize'
    }}>
      {status}
    </Box>
  );
};

const DataRow = ({ label, value, isTag = false }) => (
  <Box sx={{ display: 'flex', py: 1 }}>
    <Typography variant="body2" color="text.secondary" sx={{ width: { xs: '120px', sm: '200px' } }}>
      {label}
    </Typography>
    <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end', overflowWrap: 'anywhere' }}>
      {isTag ? <StatusTag status={value} /> : <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{value}</Typography>}
    </Box>
  </Box>
);

const StepDetails = ({ step }) => {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{step.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {step.description}
          </Typography>
        </Box>
        <IconButton size="small">
          <OpenInFullIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
        <Tabs value={0} aria-label="step tabs">
          <Tab label="Overview" sx={{ textTransform: 'none', fontWeight: 'bold', color: 'primary.main' }} />
        </Tabs>
      </Box>

      <Paper variant="outlined" sx={{ flex: 1, p: 3, backgroundColor: 'white', overflowY: 'auto' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
          Step status
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <DataRow label="State" value={step.status} isTag={true} />
          <DataRow label="Detail" value={step.status} />
          <DataRow label="Definition step id" value={`mocked-d-step-${step.id}`} />
          <DataRow label="Runtime step id" value={`mocked-r-step-${step.id}`} />
          <DataRow label="Runtime name" value={step.title} />
          <DataRow label="Runtime status" value={step.status.toUpperCase()} />
        </Box>
      </Paper>
    </Box>
  );
};

export default StepDetails;
