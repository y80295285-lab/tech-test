import React, { useState, useRef } from 'react';
import { Box, Typography, Button, IconButton, Card, CardContent, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import { DeleteOutline as DeleteOutlineIcon } from '@mui/icons-material';

const StatusTag = ({ status }) => {
  const isCompleted = status === 'completed' || status === 'Completed';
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

const JobDetails = ({ job, selectedStepId, onStepSelect, onFileUpload, onRenameFile }) => {
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameStepId, setRenameStepId] = useState(null);
  const [newFileName, setNewFileName] = useState('');
  
  const fileInputRef = useRef(null);
  const [uploadStepId, setUploadStepId] = useState(null);

  const handleActionClick = (e, step) => {
    e.stopPropagation();
    if (step.title === 'Upload' || step.buttonText === 'Upload') {
      setUploadStepId(step.id);
      fileInputRef.current.click();
    } else if (step.title === 'Rename File' || step.buttonText === 'Rename') {
      setRenameStepId(step.id);
      setNewFileName(step.fileName || 'file.txt');
      setRenameOpen(true);
    } else {
      // For other steps like Send, Signal, just mark as completed for demo purposes
      onRenameFile(job.id, step.id, step.fileName); 
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && uploadStepId) {
      onFileUpload(job.id, uploadStepId, file);
    }
    // reset input
    e.target.value = '';
  };

  const handleRenameSubmit = () => {
    onRenameFile(job.id, renameStepId, newFileName);
    setRenameOpen(false);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'white' }}>
      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleFileChange} 
      />

      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">{job.type}</Typography>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{job.name}</Typography>
          </Box>
          <IconButton size="small" color="error">
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>
        
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
          {job.started} → 4/7/2026, 10:57:55 AM
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            {job.steps.filter(s => s.status === 'completed').length}/{job.steps.length} steps completed
          </Typography>
          <StatusTag status={job.status} />
        </Box>
      </Box>

      <Box sx={{ p: 2, overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {job.steps.map((step) => {
          const isActive = step.id === selectedStepId;
          return (
            <Box key={step.id} sx={{ display: 'flex' }}>
              {isActive && (
                <Box sx={{ width: '4px', backgroundColor: 'primary.main', mr: '-4px', zIndex: 1, borderTopLeftRadius: 4, borderBottomLeftRadius: 4 }} />
              )}
              <Card 
                variant="outlined" 
                onClick={() => onStepSelect(step.id)}
                sx={{ 
                  flex: 1,
                  borderColor: isActive ? 'primary.main' : '#e0e0e0',
                  boxShadow: isActive ? '0 0 0 1px #0a23f5' : 'none',
                  cursor: 'pointer',
                  '&:hover': { backgroundColor: '#f8f9fa' }
                }}
              >
                <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                      {step.id} {step.title}
                    </Typography>
                    <StatusTag status={step.status} />
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                    {step.description}
                  </Typography>
                  {step.fileName && (
                    <Typography variant="caption" color="primary" sx={{ display: 'block', mb: 1 }}>
                      File: {step.fileName}
                    </Typography>
                  )}
                  <Button 
                    variant="outlined" 
                    size="small" 
                    onClick={(e) => handleActionClick(e, step)}
                    sx={{ color: 'text.secondary', borderColor: '#e0e0e0', textTransform: 'none' }}
                  >
                    {step.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </Box>
          );
        })}
      </Box>

      {/* Rename Dialog */}
      <Dialog open={renameOpen} onClose={() => setRenameOpen(false)}>
        <DialogTitle>Rename File</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="File Name"
            type="text"
            fullWidth
            variant="outlined"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRenameOpen(false)}>Cancel</Button>
          <Button onClick={handleRenameSubmit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default JobDetails;
