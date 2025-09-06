import React, { useState } from "react";
import { Card, CardBody, CardTitle, Button, Input, Collapse, Label, FormGroup } from "reactstrap";
import { Search, ExpandMore, ExpandLess } from "@mui/icons-material";

const FilterSidebar = () => {
    const [locationOpen, setLocationOpen] = useState(true);
    const [decorationOpen, setDecorationOpen] = useState(true);
    const [categoryOpen, setCategoryOpen] = useState(true);

    // State to track selected checkboxes
    const [selectedFilters, setSelectedFilters] = useState({
        locations: [],
        decorations: [],
        categories: []
    });

    const locations = ["Bhubaneswar", "Cuttack", "Jagatsinghpur", "Baripada", "Baleshwar", "Puri"];
    const decorations = ["Flower", "Balloon", "Light"];
    const categories = ["Wedding", "Birthday Party", "Office Party", "Get together Party", "House Party"];

    // Handle checkbox change
    const handleCheckboxChange = (type, value) => {
        setSelectedFilters((prev) => ({
            ...prev,
            [type]: prev[type].includes(value) ? prev[type].filter((item) => item !== value) : [...prev[type], value]
        }));
    };

    // Clear all selected filters
    const clearFilters = () => {
        setSelectedFilters({ locations: [], decorations: [], categories: [] });
    };

    return (
        <Card className="filter_card">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center">
                <CardTitle tag="h6" className="mb-0 fw-bold">Filter</CardTitle>
                <Button color="outline-dark" size="sm" onClick={clearFilters}>Clear</Button>
            </div>

            <hr />

            {/* Price Drop Section */}
            <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Price Drop</span>
                    <ExpandMore />
                </div>
                <input type="range" min="10000" max="100000" className="w-100 mt-2" />
                <div className="d-flex justify-content-between">
                    <small>₹10k</small>
                    <small>₹100k</small>
                </div>
            </div>

            <hr />

            {/* Location Dropdown */}
            <div>
                <div
                    className="d-flex justify-content-between align-items-center fw-bold cursor-pointer"
                    onClick={() => setLocationOpen(!locationOpen)}
                >
                    Location {locationOpen ? <ExpandLess /> : <ExpandMore />}
                </div>
                <Collapse isOpen={locationOpen}>
                    <Input type="text" placeholder="Search here" className="mt-2" />
                    {locations.map((loc, index) => (
                        <FormGroup key={index} check>
                            <Label check>
                                <Input
                                    type="checkbox"
                                    checked={selectedFilters.locations.includes(loc)}
                                    onChange={() => handleCheckboxChange("locations", loc)}
                                />{" "}
                                {loc}
                            </Label>
                        </FormGroup>
                    ))}
                </Collapse>
            </div>

            <hr />

            {/* Types of Decoration Dropdown */}
            <div>
                <div
                    className="d-flex justify-content-between align-items-center fw-bold cursor-pointer"
                    onClick={() => setDecorationOpen(!decorationOpen)}
                >
                    Types of Decoration {decorationOpen ? <ExpandLess /> : <ExpandMore />}
                </div>
                <Collapse isOpen={decorationOpen}>
                    {decorations.map((item, index) => (
                        <FormGroup key={index} check>
                            <Label check>
                                <Input
                                    type="checkbox"
                                    checked={selectedFilters.decorations.includes(item)}
                                    onChange={() => handleCheckboxChange("decorations", item)}
                                />{" "}
                                {item}
                            </Label>
                        </FormGroup>
                    ))}
                </Collapse>
            </div>

            <hr />

            {/* Categories Dropdown */}
            <div>
                <div
                    className="d-flex justify-content-between align-items-center fw-bold cursor-pointer"
                    onClick={() => setCategoryOpen(!categoryOpen)}
                >
                    Categories {categoryOpen ? <ExpandLess /> : <ExpandMore />}
                </div>
                <Collapse isOpen={categoryOpen}>
                    {categories.map((cat, index) => (
                        <FormGroup key={index} check>
                            <Label check>
                                <Input
                                    type="checkbox"
                                    checked={selectedFilters.categories.includes(cat)}
                                    onChange={() => handleCheckboxChange("categories", cat)}
                                />{" "}
                                {cat}
                            </Label>
                        </FormGroup>
                    ))}
                </Collapse>
            </div>
        </Card>
    );
};

export default FilterSidebar;
