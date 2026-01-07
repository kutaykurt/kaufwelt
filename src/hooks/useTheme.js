import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../features/theme/themeSlice';

export const useTheme = () => {
    const mode = useSelector((state) => state.theme.mode);
    const dispatch = useDispatch();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', mode);
    }, [mode]);

    return {
        mode,
        toggle: () => dispatch(toggleTheme()),
        isDark: mode === 'dark',
    };
};
