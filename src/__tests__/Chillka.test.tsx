import { fireEvent, render, screen } from '@testing-library/react';
import Chillka from '../app/projects/chillka/page';

describe('Chillka', () => {
  it('lets a visitor empty the inbox and undo', () => {
    render(<Chillka />);
    expect(screen.getByRole('heading', { name: 'Chillka', level: 1 })).toBeInTheDocument();
    const inbox = screen.getByRole('group', { name: /inbox/i });
    fireEvent.click(screen.getByRole('button', { name: /follow/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Following');
    for (const key of ['e', 'z', 'e', 'e']) fireEvent.keyDown(inbox, { key });
    expect(screen.getByText('Nothing pending')).toBeInTheDocument();
    fireEvent.keyDown(inbox, { key: 'u' });
    expect(screen.queryByText('Nothing pending')).not.toBeInTheDocument();
  });
});
