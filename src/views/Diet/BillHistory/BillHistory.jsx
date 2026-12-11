
import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/joy';

import KotItemHeader from '../KotItemList/KotItemHeader';
import BillHoderComponent from './Components/BillHoderComponent';
import BillStatusFilter from './Components/BillStatusFilter';
import { axioslogin } from 'src/views/Axios/Axios';

const BillHistory = () => {


    const [filters, setFilters] = useState({
        search: '',
        fromDate: '',
        toDate: '',
        bill_type: '',
        billing_status: '',
        bill_pay_type: '',
        bill_generated_location: '',
        is_settled: ''
    });

    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(false);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false
    });

    const requestTimer = useRef(null);

    const getBillHistory = async (page = 1, currentFilters = filters) => {
        try {
            setLoading(true);

            const response = await axioslogin.get(
                '/dietdelivery/get-bill-history',
                {
                    params: {
                        ...currentFilters,
                        page,
                        limit: 20
                    }
                }
            );

            if (response.data.success === 1) {
                setBills(response.data.data.bills || []);
                setPagination(response.data.data.pagination);
            } else {
                setBills([]);
            }
        } catch (error) {
            console.error('Bill History Fetch Error:', error);
            setBills([]);
        } finally {
            setLoading(false);
        }
    };

    // Initial fetch
    useEffect(() => {
        getBillHistory(1);

        return () => clearTimeout(requestTimer.current);
    }, []);

    // Filter change handler with debounce
    const handleFiltersChange = (updatedFilters) => {
        setFilters(updatedFilters);

        clearTimeout(requestTimer.current);

        requestTimer.current = setTimeout(() => {
            getBillHistory(1, updatedFilters);
        }, 700);
    };

    return (
        <Box
            sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column'
            }}
        >
            <KotItemHeader
                name="BILL HISTORY DETAILS"
                goBackPath=""
            />

            <BillStatusFilter
                filters={filters}
                onFiltersChange={handleFiltersChange}
            />

            <BillHoderComponent
                bills={bills}
                loading={loading}
                pagination={pagination}
                getBillHistory={getBillHistory}

            />
        </Box>
    );
};

export default BillHistory;
