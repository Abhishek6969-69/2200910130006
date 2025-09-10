
import React, { useState } from "react";
import { TextField, Button, Container, Typography, Card, CardContent, Alert, IconButton, Tooltip, Box } from "@mui/material";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { createShortUrl } from "../services/api";

export default function UrlShortenerPage() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    setResult(null);
    setCopied(false);
    try {
      const res = await createShortUrl({ url, validity: 30 });
      setResult(res);
    } catch (err) {
      setResult({ error: err.response?.data || err.message });
    }
  };

  const handleCopy = (link) => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Card elevation={3} sx={{ p: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom align="center">URL Shortener</Typography>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField fullWidth label="Enter URL" value={url} onChange={e => setUrl(e.target.value)} />
            <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
          </Box>
          {result && (
            <Box sx={{ mt: 3 }}>
              {result.shortLink ? (
                <Alert severity="success" sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body1">Short Link:</Typography>
                    <a href={result.shortLink} target="_blank" rel="noreferrer">{result.shortLink}</a>
                    <Tooltip title="Copy">
                      <IconButton size="small" onClick={() => handleCopy(result.shortLink)}>
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    {copied && <Typography variant="caption" color="primary">Copied!</Typography>}
                  </Box>
                  <Typography variant="body2">Expiry: {result.expiry}</Typography>
                </Alert>
              ) : (
                <Alert severity="error">Error: {JSON.stringify(result)}</Alert>
              )}
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}
