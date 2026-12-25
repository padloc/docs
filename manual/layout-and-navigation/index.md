---
title: Layout & Navigation
weight: 2.5
icon: desktop
description:
    Find the main menu, go back to a previous view and resize panes on different
    screens.
---

{% from "components/screenshot.njk" import screenshot %}

Padloc adapts to the width of your window. Rotating a tablet or narrowing a
browser window can change which panes you see at once.

In older versions and some screenshots, **Spaces** appear as **Organizations**.

## Desktop

On a wide screen, the main menu stays open on the left. Choose a vault to see
its items in the middle pane. Select an item to see its details on the right.
You can switch items without leaving the list.

{{ screenshot("desktop", "Desktop showing the full main menu, item list and selected login side by side", 1320, 800) }}

## Tablet

At medium widths, the menu collapses to a strip of icons so the list and details
can stay side by side. Tap an icon to go straight to that section. Tap the menu
button at the top left to see the labels, individual vaults and bottom toolbar.

{{ screenshot("items", "Tablet layout with a narrow strip of menu icons beside the item list and details") }}

## Mobile

On a narrow screen, Padloc shows one pane at a time. Tap an item to open its
details. Tap the back arrow at the top left to return to the list.

The bottom navigation bar gives you five shortcuts. From left to right, they
open the **Menu**, **Vaults & Items**, **Spaces**, **Security Report** and
**Settings**.

{{ screenshot("phone", "Mobile item list with five navigation shortcuts along the bottom", 375, 667) }}

## Main menu

Choose **All Vaults** to browse everything you can access, or **My Vault** for
personal items. Expand a Space to open a shared vault. If you manage the Space,
choose **Manage** to review [members and permissions](../orgs/#managing-access).

Use **Recently Used** or **Favorites** to get back to a login quickly. Expand
**Tags** to [filter items](../search/#filtering-by-tags) across vaults, or
choose **Attachments** to find items with files. The menu also gives you access
to the [Security Report](../security-report/),
[Password Generator](../vaults/#standalone-password-generator),
[Settings](../settings/) and support.

{{ screenshot("menu", "Expanded mobile menu with Lock, Theme and Sync along its bottom edge", 375, 667) }}

### Bottom toolbar

The expanded menu has these controls along its bottom edge.

-   **Lock** locks Padloc immediately and keeps you signed in.
    [Unlock it](../locking-and-unlocking/) to access your vaults again.
-   **Theme** cycles through **System**, **Dark** and **Light**. System follows
    your device's appearance. To select a theme directly, open **Settings →
    Display**.
-   **Sync** starts a sync with the server. If you just saved a login on another
    device, use this button to fetch the latest changes.
-   **Invites** appears on the right when you have an invite to accept or a
    membership to confirm. On a phone, the **Spaces** badge shows the same
    [pending actions](../orgs/#finding-invites).

## Going back

In a browser, use the browser's **Back** button to retrace your steps. If you
opened Padloc from a link, Back can take you to the page you came from. To
return to the item list from a detail screen on a phone, use Padloc's own back
arrow.

On Android, use the system **Back** button or back gesture to return to the
previous view while Padloc is unlocked. If there's no earlier view in Padloc,
Android handles the Back action.

## Resizing panes

When two panes are visible, drag the divider between them. For example, drag it
to the right to make room for longer item names, or to the left to give the
selected item more space. Padloc remembers your preferred split separately for
vault items, Space management and the Security Report.

To resize with a keyboard, press **Tab** until the divider has focus. Use **←**
and **→** for small adjustments, **Home** for the narrowest list or **End** for
the widest. Double-click the divider to restore the default split.
