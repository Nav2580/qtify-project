import React from 'react';
import styles from './Search.module.css';
import { ReactComponent as SearchIcon } from '../../assets/search-icon.svg';
import { styled } from '@mui/system';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from '@mui/material';
import { truncate } from '../../helpers/helpers';

const Listbox = styled('ul')({
  width: '100%',
  margin: 0,
  padding: 0,
  position: 'absolute',
  borderRadius: '0px 0px 10px 10px',
  border: '1px solid var(--color-primary)',
  top: 60,
  height: 'max-content',
  maxHeight: '500px',
  zIndex: 10,
  overflowY: 'scroll',
  left: 0,
  bottom: 0,
  right: 0,
  listStyle: 'none',
  backgroundColor: 'var(--color-black)',
  overflow: 'auto',
});

function Search({ searchData, placeholder }) {
  const navigate = useNavigate();

  const handleSelect = (event, value) => {
    if (value && value.slug) {
      navigate(`/album/${value.slug}`);
    }
  };

  return (
    <div className={styles.wrapper}>
      <Autocomplete
        freeSolo
        options={searchData || []}
        getOptionLabel={(option) => option.title || ''}
        onChange={handleSelect}
        sx={{ width: 500 }}
        renderInput={(params) => (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              height: '48px', // fixed height for input + button
            }}
          >
            <TextField
              {...params}
              placeholder={placeholder}
              variant="outlined"
              size="small"
              InputProps={{
                ...params.InputProps,
                style: {
                  borderRadius: '8px 0 0 8px',
                  backgroundColor: '#fff',
                  height: '48px',
                  padding: '0 12px',
                },
              }}
            />
            <button
              className={styles.searchButton}
              type="submit"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon />
            </button>
          </div>
        )}
      />
    </div>
  );
}

export default Search;
