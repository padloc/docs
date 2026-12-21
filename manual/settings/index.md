---
title: Settings
weight: 6
icon: cog
description: A tour of the various features hidden under Settings.
---

{% from "components/screenshot.njk" import screenshot %}

Open **Settings** from the main menu or tap the cog on the phone navigation bar.
Choose a section to see its controls. On narrow screens, use the back arrow to
switch sections.

## Account

### Change Your Display Name

Your display name is what other Padloc users will see next to your email address
if you are a member of any [organizations](../orgs). To change your display
name, simply enter the updated name, then click
<span class="highlighted button">Save</span> to confirm the change.

{{ screenshot("account", "Account settings with email, display name and sign-out controls") }}

### Change Your Email Address

In **Settings → Account**, replace the address in **Email** and click **Save**.
Enter your master password when prompted and complete verification of the new
address. Use the new email address for future logins.

> **Important:** Changing your email address suspends your membership in
> organizations you do not own. Ask the organization owner to unsuspend you to
> restore access to their shared vaults.

### Log Out

To log out of your Padloc account, go to the [account settings](#account), then
click the button labeled <span
class="button">Log Out</span>. This will delete all your locally stored data and
bring you back to the login screen.

### Deleting Your Account

<blockquote class="red">
    <strong><i class="exclamation-triangle"></i> Important:</strong> Deleting your
    account will cancel any active subscriptions and permanently erase all your data
    from Padloc, <strong>including all organizations owned by you and associated data</strong>.
    This action is not reversible!
</blockquote>

To delete your Padloc account, go to the [account settings](#account), then
click the button labeled <span
class="button">Delete Account</span>. You'll have to enter your master password,
then confirm your choice by typing out the word "DELETE" and hitting
<span class="red highlighted button">Delete</span>.

## Security

{{ screenshot("security", "Security settings for automatic locking, biometric unlock and multi-factor authentication") }}

### Changing Your Master Password

To change your master password, go to the [security settings](#security), then
click the button labeled <span
class="button">Change Master Password</span>. After entering your current
password, enter your new password and confirm it by retyping it in the input
below. To confirm the change, click <span class="highlighted button">OK</span>.

### Auto Lock

The **Auto Lock** feature allows you to configure whether you want Padloc to
automatically lock after a certain period of inactivity (no interaction with the
app). To enable or disable the feature, simply toggle the button labeled
<span class="button">Lock Automatically <i class="toggle-on"></i></span>. To
adjust the duration after which the app should auto-lock, drag the slider right
below the button.

You can read more
[about locking and unlocking here](/manual/locking-and-unlocking/).

### Biometric Unlock

On a supported device, **Biometric Unlock** lets you unlock Padloc using your
device's biometric authentication. Availability depends on the app and device;
the security settings show **Not Supported** when it is unavailable. Set it up
separately on each device and keep your master password available for logging in
again.

### Multi-Factor Authentication

Multi-factor authentication (MFA) adds a verification step when logging in on a
new or untrusted device. It does not replace your master password.

1. Open **Settings → Security** and select **Add MFA Method**.
2. Choose an available method: **TOTP** for an authenticator app, or **Hardware
   Key** for a supported security key.
3. Follow the setup prompts and complete the verification step to activate it.
4. Use the method's options menu to **Test** it or **Remove** it later.

{{ screenshot("mfa", "Adding a second authentication method") }}

The authenticator for your Padloc account needs to be accessible while Padloc is
locked. Storing codes for other services in
[one-time password fields](../vaults/#one-time-passwords) is a separate feature.

### Active Sessions and Trusted Devices

**Active Sessions** lists browsers and devices logged into your account, with
last activity and location information when available. Closing a tab or
uninstalling an app does not automatically revoke its session. Use the trash
button beside an old or unrecognized session and confirm **Revoke**. The current
session cannot be revoked here; use [Log Out](#log-out) instead.

**Trusted Devices** lists devices that can log in with your email address and
master password without an MFA challenge. Remove a lost or unrecognized device
using its trash button. Review both lists: removing trust and revoking a session
serve different purposes.

A checkmark identifies **Current Session** and **Current Device**. Compare the
last activity and location before removing access. The location may be unknown.

{{ screenshot("notifications", "Session and device details above report checks and email notifications") }}

### Security Report Checks

Under **Security Report**, choose which checks to enable: **Weak Passwords**,
**Reused Passwords**, **Compromised Passwords**, and **Expiring or Expired
Items**. Read [Security Report](../security-report/) for what the results mean
and how to act on them.

### Email Notifications

Under **Email Notifications**, choose whether to receive messages about **Failed
Login Attempts** and **New Logins (on new or untrusted devices)**. These options
control notifications; they do not change your MFA methods.

## Display

{{ screenshot("display", "Display settings with separate list and detail controls") }}

### Theme

Choose **Light**, **Dark** or **System**. System follows changes to your device
appearance. The appearance control in the main menu also lets you switch themes.

### List View

Turn off **Show Fields** to fit more items on screen. Compact rows keep the item
name and vault visible. Open an item to see its fields. Turn **Show Fields**
back on to copy values from the list.

{{ screenshot("compact", "Compact vault rows with field previews turned off") }}

### Favicons

**Enable Favicons** loads website icons for items with a URL. Turn this off to
use generic item icons.

### Reveal Masked Fields On Hover

**List View** and **Detail View** each have a **Reveal Masked Fields on Hover**
switch. For example, leave it off for list rows and enable it for details if you
only want to reveal a password after opening its item. On touchscreens use the
field's reveal control.

## Tags

Open **Settings → Tags**, or choose **Manage Tags** from the Tags menu in the
sidebar, to organize tags across your account.

-   Use **+** to create a tag before adding it to an item.
-   Drag tags to change their order in the sidebar and suggestions.
-   Use the color control beside a tag to give it a color.
-   Open a tag's **…** menu to **Rename**, **Delete**, or **Unlist** it.

Renaming a tag updates its name on items you can edit. Deleting a tag removes it
from those items, but does not delete the items themselves. Tags on read-only
items cannot be renamed or deleted through this screen.

**Unlist** hides a tag from the main menu and suggestions while keeping it on
its items. In the **Unlisted** section, choose **Remove From Unlisted** to show
it again.

The count beside each tag shows how many items use it. The menu remains
available even when the count is zero.

{{ screenshot("tags", "Colored tags with usage counts, menus and the Unlisted section") }}

## Tools

### Importing Data

Padloc provides an easy way to import data from other applications. Supported
formats are:

-   **Comma Separated Values
    ([CSV](https://en.wikipedia.org/wiki/Comma-separated_values))** - Many
    applications support exporting data in this format, and Padloc provides a
    powerful import assistant that should allow you to import data from pretty
    much anywhere that allows exporting to CSV.

-   **Other password managers** - The format selector also includes LastPass,
    1Password (1pux), Bitwarden (JSON), Dashlane (CSV), KeePass (CSV), NordPass
    (CSV), iCloud (CSV), Chrome (CSV), Firefox (CSV), and Padlock (v2). Export
    in the matching format from the source application, then select that format
    in Padloc if automatic detection picks a different one.

-   **Encrypted Padloc Export** - Padloc has its own, encrypted export format
    which naturally is supported and recognized automatically. Encrypted Padloc
    Exports are protected by a password which you'll have to provide during the
    import process.

1. Open **Settings → Tools**, choose **Import** and select your file.
2. Check the detected format. Enter the export password if the file is
   encrypted. For CSV files, review the [column mappings](#csv-import-options).
3. Choose the **Target Vault**, check the item count and select **Import**.

{{ screenshot("tools", "Tools with Import and Export actions") }}

### CSV Import Options

[CSV files](https://en.wikipedia.org/wiki/Comma-separated_values) are a fairly
open format, and their structure can vary significantly depending on where you
exported them from. In order to properly process the data in your CSV file,
Padloc needs some additional info from you.

{{ screenshot("import", "CSV import with header, name, tag and field mapping controls") }}

#### 1. Does the first row contain field names?

The first line in a CSV file is commonly used to label the columns in the file.
If present, this information is helpful for Padloc to determine the
[name and tags columns](#2.-pick-the-name-and-tags-columns), as well as properly
naming fields. If the first line in your CSV file does **not** contain field
names but actual data, you can disable this option via the
<span class="button">First row contains field names
<i class="toggle-on"></i></span> button. When in doubt, it's usually best to
leave this option on.

#### 2. Pick the name and tags columns

In addition to regular fields, there are two special properties that are treated
specially. Padloc will try to determine the correct columns for these
automatically, but you still have the option to adjust this manually.

The **name column** is where the item name is stored. This is usually the first
column. This is the only column that is required for a successful import.

The **tags column** determines which column should be used for
[tags](../vaults/#tags). This column should contain a comma-separated list of
tag names. If the application you're importing from doesn't have a suitable
equivalent for Padloc's tags, you can set this to **None**.

> **<i class="info-circle"></i> Note:** Other applications may have a similar
> concept to tags, but under a different name like "categories" or "folders".
> These may still be usable as tags, as long as they're formatted as a
> comma-separated list.

#### 3. Adjust field names and types

Based on the structure of the CSV file and the information you provided in the
previous steps, Padloc will detect and extract all additional columns and
interpret them as fields for your vault items. Again, Padloc will do its best to
automatically determine the correct name and type for each field, but we
recommend still checking these so you can make adjustments in case we got
something wrong.

Check **Field Type** as well as the field name: a column named "One-Time
Password" may initially be detected as **Password**. Change it to **One-Time
Password** to generate codes from its secret. Choose **Richtext / Markdown** for
formatted notes, or **Ignore/skip this column** for data you do not want to
import. The item name column and a regular field called "Name" can be different
columns; check the column numbers when labels repeat.

After importing, open a few items to check names, tags, fields, and generated
codes before removing the original export. Importing a CSV does not restore
attachments or item history.

### Exporting Data

Here is how you export your data from Padloc:

1. Go to <span class="button"><i class="cog"></i> Settings</span> /
   <span class="button"><i class="screwdriver-wrench"></i> Tools</span>
2. Click <span class="button"><i class="file-export"></i> Export...</span>
3. Under <span class="button">Target Vault <i class="caret-down"></i></span>,
   choose the vault you'd like to export. You can also choose **All Vaults**,
   which will create export files for all vaults at once and bundle them in a
   `.zip` file before downloading.
4. Under <span class="button">Format <i class="caret-down"></i></span>, select
   **Encrypted Container** or **CSV**.
5. The <span class="highlighted button">Export [x] Items</span> button at the
   bottom of the dialog will indicate how many items will be exported. Click it
   to continue.
6. If you chose the **Encrypted Container** option, you'll now have to enter a
   password to protect your data. This does not have to be the same as your
   master password but should be sufficiently strong. The app will warn you if
   you choose a password that is considered too weak.

> Anyone with the CSV file can read its contents. Choose **Encrypted Container**
> for a protected backup and keep the export password somewhere you can access
> if you're locked out.

{{ screenshot("export", "Exporting My Vault as a password-protected encrypted container") }}
