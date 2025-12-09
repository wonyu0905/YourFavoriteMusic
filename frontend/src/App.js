import React, { useEffect, useState } from "react";
import axios from "axios";
//import './App.css';
import PropTypes from "prop-types";
import { createTheme, ThemeProvider } from "@material-ui/core/styles";
//import MuiThemeProvider from '@material-ui/core/styles/MuiThemeProvider';
import {
  AppBar,
  Typography,
  TextField,
  Button,
  Input,
  Tabs,
  Tab,
  Box,
} from "@material-ui/core";

//import Toolbar from '@material-ui/core/Toolbar';
//import MenuIcon from '@material-ui/icons/Menu';
//import IconButton from '@material-ui/core/IconButton';
//import ExitToApp from '@material-ui/icons/ExitToApp';
//import Drawer from '@material-ui/core/Drawer';
//import Forms from './Forms';
//import HomeIcon from '@material-ui/icons/Home';
//import Typography from '@material-ui/core/Typography';
import MusicList from "./MusicList";
import LikeList from "./LikeList";
//import { searchMusic } from "./mock";
//import { Search } from "@material-ui/icons";

import PlayList from "./PlayList";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function App() {
  const [value, setValue] = React.useState(0);
  const [music_list, setMusic_list] = useState([]);
  const [searchWord, setSearchWord] = useState("");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSearchTextChange = (event) => {
    setSearchWord(event.target.value);
  };

  const handleSearch = (event) => {
    event.preventDefault();
    console.log(searchWord);
    axios
      .get(`/musicSearch/${searchWord}`)
      .then((res) => {
        //console.log(res.data.results);
        const result = res.data.results.filter(
          (v, i) =>
            res.data.results.findIndex(
              (x) => x.collectionId == v.collectionId
            ) == i
        );
        setSearchWord("");
        setMusic_list(result);
        //console.log(result);
      })
      .catch((error) => console.log(error));
  };

  const theme = createTheme({
    typography: {
      fontFamily: ["-apple-system", "BlinkMacSystemFont"].join(","),
    },
  });
  return (
    <div>
      <ThemeProvider theme={theme}>
        <AppBar
          position="fixed"
          style={{ backgroundColor: "white", boxShadow: "none" }}
        >
          <Typography align="center" variant="h3" style={{ color: "#F06292" }}>
            Your Favorite Musics
          </Typography>
        </AppBar>
        <div style={{ height: 60, width: "100%" }}></div>

        <Box sx={{ width: "100%" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              centered
            >
              <Tab label="Search Album" {...a11yProps(0)} />
              <Tab label="Favorite Album" {...a11yProps(1)} />
              <Tab label="Play List" {...a11yProps(2)} />
            </Tabs>
          </Box>
          <TabPanel value={value} index={0}>
            <form style={{ display: "flex", marginBottom: 20 }}>
              <div
                style={{
                  display: "flex",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <TextField
                  variant="outlined"
                  label="Music Album Search"
                  type="search"
                  style={{ width: 450 }}
                  onChange={handleSearchTextChange}
                  value={searchWord}
                ></TextField>
                <Button
                  variant="contained"
                  type="submit"
                  onClick={handleSearch}
                  style={{
                    marginLeft: 20,
                    backgroundColor: "#F06292",
                    color: "black",
                  }}
                >
                  Search
                </Button>
              </div>
            </form>
            {music_list && music_list.length > 0 && (
              <MusicList list={music_list}></MusicList>
            )}
          </TabPanel>
          <TabPanel value={value} index={1}>
            <LikeList />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <PlayList></PlayList>
          </TabPanel>
        </Box>
      </ThemeProvider>
    </div>
  );
}
