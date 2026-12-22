import '@testing-library/jest-dom/vitest';

import { render, screen } from '@/lib/test-utils';

import ErrorContent from '../error-content';

describe('<ErrorContent />', () => {
  it('should render', () => {
    render(<ErrorContent>something</ErrorContent>);

    expect(screen.getByText(/something/)).toBeInTheDocument();
  });
});
