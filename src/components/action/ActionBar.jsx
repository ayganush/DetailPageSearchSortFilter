import Button from "@mui/material/Button";
import { useDispatch } from "react-redux";
import { SearchProduct, SortProductTitle, SortProductPrice } from "../../redux/features/productSlice";
import { TextField } from "@mui/material";
import { useState } from "react";
import "./ActionBar.css";

const ActionBar = () => {
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState("");

  const HandleSortAz = () => {
    dispatch(SortProductTitle("az"));
  };
  const HandleSortZa = () => {
    dispatch(SortProductTitle("za"));
  };
  const HandleSortLow = () => {
    dispatch(SortProductPrice("low"));
  };
  const HandleSortHigh = () => {
    dispatch(SortProductPrice("high"));
  };

  const handleSearch = () => {
    dispatch(SearchProduct(searchText));
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="action_bar">
      <div className="sort">
        <Button variant="outlined" sx={{ textTransform: "capitalize" }} onClick={HandleSortAz}>A-Z</Button>
        <Button variant="outlined" sx={{ textTransform: "capitalize" }} onClick={HandleSortZa}>Z-A</Button>
      </div>

      <div className="search">
        <TextField
          label="Search..."
          variant="outlined"
          size="small"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={handleEnter}
        />
        <Button variant="contained" sx={{ marginLeft: "8px" }} onClick={handleSearch}>
          Search
        </Button>
      </div>

      <div className="sort">
        <Button variant="outlined" sx={{ textTransform: "capitalize" }} onClick={HandleSortLow}>Low-to-High</Button>
        <Button variant="outlined" sx={{ textTransform: "capitalize" }} onClick={HandleSortHigh}>High-to-Low</Button>
      </div>
    </div>
  );
};

export default ActionBar;
