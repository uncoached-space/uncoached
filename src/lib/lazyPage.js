import { lazy } from 'react';

// Loads a page only when it is first visited.
//
// After a new version is deployed, a tab that was opened earlier can ask for a
// page file that no longer exists. Instead of showing a broken page, reload
// once to pick up the new version. The flag stops a reload loop if the file
// really is missing.
const RELOAD_FLAG = 'uncoached-reloaded-for-new-version';

export default function lazyPage(load) {
    return lazy(() =>
        load()
            .then((mod) => {
                try { sessionStorage.removeItem(RELOAD_FLAG); } catch { /* ignore */ }
                return mod;
            })
            .catch((err) => {
                let reloaded = false;
                try { reloaded = sessionStorage.getItem(RELOAD_FLAG) === '1'; } catch { /* ignore */ }
                if (!reloaded) {
                    try { sessionStorage.setItem(RELOAD_FLAG, '1'); } catch { /* ignore */ }
                    window.location.reload();
                    return new Promise(() => {}); // wait for the reload
                }
                throw err;
            })
    );
}
