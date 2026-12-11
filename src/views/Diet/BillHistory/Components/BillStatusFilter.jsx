
import React, { memo } from 'react';
import { Box, Typography } from '@mui/joy';

import {
    KotFilterProvider,
} from '../../DietReducer/contextprovider/KotFilterContext';

// FILTER INPUT - OUTSIDE PARENT COMPONENT
const FilterInput = ({
    placeholder,
    value,
    onChange,
    width = 160,
    type = 'text'
}) => (
    <div
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5
        }}
    >
        <input
            className="qty-input"
            placeholder={placeholder}
            type={type}
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value)}
            style={{
                width,
                fontSize: '12px',
                height: 30,
                boxSizing: 'border-box'
            }}
        />
    </div>
);

// FILTER SELECT - OUTSIDE PARENT COMPONENT
const FilterSelect = ({
    value,
    onChange,
    options,
    width = 140
}) => (
    <select
        className="qty-input"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{
            width,
            height: 30,
            fontSize: 12,
            padding: '0px 6px',
            cursor: 'pointer',
            boxSizing: 'border-box'
        }}
    >
        {options.map(option => (
            <option
                key={option.value}
                value={option.value}
            >
                {option.label}
            </option>
        ))}
    </select>
);

// FILTER FIELD - OUTSIDE PARENT COMPONENT
const FilterField = ({ label, children }) => (
    <Box
        sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5
        }}
    >
        <Typography
            level="body-xs"
            sx={{
                fontSize: 10,
                fontWeight: 600,
                color: '#666'
            }}
        >
            {label}
        </Typography>

        {children}
    </Box>
);

const BillStatusFilter = ({
    filters,
    onFiltersChange
}) => {

    const handleFilterChange = (name, value) => {
        onFiltersChange?.({
            ...filters,
            [name]: value
        });
    };

    const handleClearFilters = () => {
        onFiltersChange?.({
            search: '',
            fromDate: '',
            toDate: '',
            bill_type: '',
            billing_status: '',
            bill_pay_type: '',
            bill_generated_location: '',
            is_settled: ''
        });
    };

    return (
        <KotFilterProvider>
            <Box
                sx={{
                    width: '100%',
                    minHeight: 40,
                    border: '1px solid #e9e5e56c',
                    mt: 1,
                    p: 1,
                    bgcolor: '#f6f6f6d9',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    borderRight: '4px solid #7c51a1',
                    borderLeft: '4px solid #7c51a1',
                    borderRadius: 5,
                    flexWrap: 'wrap'
                }}
            >

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: 1.5,
                        flexWrap: 'wrap',
                        flex: 1
                    }}
                >

                    {/* SEARCH */}
                    <FilterField label="SEARCH BILL">
                        <FilterInput
                            placeholder="Bill No / Patient ID / IP No"
                            value={filters?.search}
                            width={210}
                            onChange={(value) =>
                                handleFilterChange('search', value)
                            }
                        />
                    </FilterField>

                    {/* FROM DATE */}
                    <FilterField label="FROM DATE">
                        <FilterInput
                            type="date"
                            value={filters?.fromDate}
                            width={135}
                            onChange={(value) =>
                                handleFilterChange('fromDate', value)
                            }
                        />
                    </FilterField>

                    {/* TO DATE */}
                    <FilterField label="TO DATE">
                        <FilterInput
                            type="date"
                            value={filters?.toDate}
                            width={135}
                            onChange={(value) =>
                                handleFilterChange('toDate', value)
                            }
                        />
                    </FilterField>

                    {/* BILL TYPE */}
                    <FilterField label="BILL TYPE">
                        <FilterSelect
                            value={filters?.bill_type}
                            width={145}
                            onChange={(value) =>
                                handleFilterChange('bill_type', value)
                            }
                            options={[
                                { label: 'All Bill Types', value: '' },
                                { label: 'Pre Generated', value: 'PRE_GENERATED' },
                                { label: 'Delivery Generated', value: 'DELIVERY_GENERATED' }
                            ]}
                        />
                    </FilterField>

                    {/* BILL STATUS */}
                    <FilterField label="BILL STATUS">
                        <FilterSelect
                            value={filters?.billing_status}
                            width={125}
                            onChange={(value) =>
                                handleFilterChange('billing_status', value)
                            }
                            options={[
                                { label: 'All Status', value: '' },
                                { label: 'Open', value: 'OPEN' },
                                { label: 'Partial', value: 'PARTIAL' },
                                { label: 'Paid', value: 'PAID' },
                                { label: 'Cancelled', value: 'CANCELLED' }
                            ]}
                        />
                    </FilterField>

                    {/* PAYMENT TYPE */}
                    <FilterField label="PAYMENT TYPE">
                        <FilterSelect
                            value={filters?.bill_pay_type}
                            width={155}
                            onChange={(value) =>
                                handleFilterChange('bill_pay_type', value)
                            }
                            options={[
                                { label: 'All Payment Types', value: '' },
                                { label: 'Cash', value: 'CASH' },
                                { label: 'Inpatient Credit', value: 'INPATIENT_CREDIT' },
                                { label: 'Bystander Credit', value: 'BYSTANDER_CREDIT' }
                            ]}
                        />
                    </FilterField>

                    {/* BILL LOCATION */}
                    <FilterField label="BILL LOCATION">
                        <FilterSelect
                            value={filters?.bill_generated_location}
                            width={125}
                            onChange={(value) =>
                                handleFilterChange('bill_generated_location', value)
                            }
                            options={[
                                { label: 'All Locations', value: '' },
                                { label: 'Canteen', value: 'CANTEEN' },
                                { label: 'Delivery', value: 'DELIVERY' }
                            ]}
                        />
                    </FilterField>

                    {/* SETTLEMENT */}
                    <FilterField label="SETTLEMENT">
                        <FilterSelect
                            value={filters?.is_settled}
                            width={115}
                            onChange={(value) =>
                                handleFilterChange('is_settled', value)
                            }
                            options={[
                                { label: 'All', value: '' },
                                { label: 'Settled', value: 'Y' },
                                { label: 'Not Settled', value: 'N' }
                            ]}
                        />
                    </FilterField>

                </Box>

                {/* CLEAR FILTERS */}
                <Box
                    onClick={handleClearFilters}
                    sx={{
                        px: 1.5,
                        py: 0.8,
                        borderRadius: 5,
                        bgcolor: '#eee7f4',
                        color: '#7c51a1',
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        '&:hover': {
                            bgcolor: '#e3d5ef'
                        }
                    }}
                >
                    Clear Filters
                </Box>

            </Box>
        </KotFilterProvider>
    );
};

export default memo(BillStatusFilter);
