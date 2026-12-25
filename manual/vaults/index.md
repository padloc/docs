---
title: Vaults & Vault Items
weight: 3
icon: cubes
description: Everything you need to know about Vaults and Vault Items
---

{% from "components/screenshot.njk" import screenshot %}

A **vault** contains **items**. Each item has a name and a collection of fields,
such as a username, password or website. **My Vault** is private. Anyone with
access to a shared vault can read the items you put there.

## Creating Vault Items

1. Open a vault and choose **+** above the item list. In an empty vault you can
   also choose **New Vault Item**.
2. Check **Select Vault** before entering a secret. Choose an **Item Type** and
   select **Create**.

{{ screenshot("new-item", "New Vault Item with My Vault and Website / App selected") }}

3. Give the item a recognizable name. For a **Website / App** login, fill in
   your username, password and website. Include the URL so the
   [browser extension](../extensions/#website-matching) can find it.
4. Choose **Save**. Select the item in the list to check its details.

{{ screenshot("items", "A saved Figma login with tags, username, masked password, website and one-time code") }}

## Editing Vault Items

Open an item and select the pencil. On a narrow screen, open **… → Edit**. If
you have read access only, ask a vault administrator for write access. Choose
**Save** at the bottom when you're finished, or **Cancel** to discard your
edits.

{{ screenshot("edit", "Editing a login with controls for changing fields and saving changes") }}

### Adding Fields

In edit mode, choose **Add Field** below the existing fields and select the
type. Give the field a label that distinguishes it from similar fields, such as
“Backup email”. Choose the type to match how you'll use the value. A password
field masks its contents and a website field can open a URL.

{{ screenshot("fields", "Field type menu in the item editor") }}

### Deleting Fields

In edit mode, select the remove control beside the field, confirm **Remove** and
save. This removes one field from the item.

### Reordering Fields

In edit mode, use the up and down arrows beside a field and save. Put the values
you use most often first so they're easy to reach in the list.

## Generating Passwords

When creating a login or changing a password, choose the dice beside the
password field. For a **passphrase**, set the word separator, language and
number of words. Choose **random string** if the site has character or length
requirements. Select **Regenerate** for another suggestion and **Use** to fill
the field.

{{ screenshot("generate", "Generate Password dialog with passphrase settings and Use button") }}

Use the same new value on the service and in Padloc. Saving an item alone
doesn't change your credentials on the service.

### Standalone Password Generator

Open **Password Generator** from the main menu to generate a password without
opening an item. Use **Copy** and save the value in the appropriate item before
leaving the generator.

{{ screenshot("generator", "Standalone generator with Regenerate and Copy controls") }}

## Using Fields

Select a field value in the list to copy it. In the detail view, use the field's
actions to copy a value, reveal a masked field or open a website. If you only
see names in the list, enable [Show Fields](../settings/#list-view).

### One-Time Passwords

When a service asks you to set up an authenticator, add a **One-Time Password**
field. Scan the service's setup QR code on a supported device or enter its setup
secret. Save the item and use the current code to finish setup at the service.
The indicator shows when the code will change. If it is about to expire, wait
for the next one.

Keep the authenticator for
[signing in to Padloc](../settings/#multi-factor-authentication) accessible
while Padloc is locked.

### Richtext / Markdown Notes

Add a **Richtext / Markdown** field for longer text such as recovery
instructions. Use the expanded editor to format the note. Finish editing the
note and save the item.

## Deleting Items

Open **… → Delete Item**, check the item name and confirm deletion. Deleting a
shared item removes it for everyone who uses that vault.

### Deleting Multiple Items

Choose the checklist above the list and select the items. The toolbar shows the
count. Review it before choosing the trash icon and confirming. Use the **×** to
leave selection mode.

{{ screenshot("selection", "Two checked items with move and delete actions above the list") }}

## Moving Items Between Vaults

Open **… → Move To Vault**, select the destination and confirm the move. For
multiple items, use the move action in the selection toolbar. You need write
access to both vaults. Items with attachments can't be moved.

{{ screenshot("move", "Choosing a destination vault for a login") }}

Check who can read the destination first. Moving an item out of a shared vault
can't revoke copies people already made.

## Tags

Choose **Add Tag** or the **+** beside existing tags. Type a name and press
Enter or select a suggestion. Save your changes. A tag can connect items across
vaults without changing who has access.
[Filter by tag](../search/#filtering-by-tags) or
[manage colors and visibility](../settings/#tags).

## Favorites

Select the star in the item header to add it to **Favorites**. Select it again
to remove it from Favorites while keeping it in its vault.

## Expiration Period

Under **Expiration**, choose **Add Expiration**, enter the number of days after
an update and save. Review overdue items in
[Security Report](../security-report/). Expiration is a reminder. It doesn't
disable the login on the service. Use **Remove Expiration** to stop tracking it.

## Item History

Open an item and scroll to **History**. The first save creates a single
**Current Version**. Each edit moves the last version into history. Padloc keeps
up to ten previous versions.

A plus marks creation and a pencil marks an edit. A restore icon marks a version
brought back from history. The main timestamp tells you when someone restored
it. The date underneath identifies the version they chose.

In a shared vault, look below each timestamp to see who made the change.
**Unknown user** means Padloc couldn't identify the editor.

### Comparing and restoring versions

Select a previous version to compare it with the current one. Crossed-out text
shows what restoring would replace or remove. The remaining text shows what
you'd get back. **[no value]** and **[no tags]** mark empty entries.

{{ screenshot("history", "A previous login version with Restore and Cancel controls") }}

Choose **Cancel** to leave the item unchanged. To bring back the earlier name,
tags and fields, select **Restore** and confirm. This creates a new current
version. Restoring a saved password in Padloc doesn't change the password on the
website.

## Attachments

Under **Attachments**, choose **Upload Attachment** or drag a file onto the
item. If the item already has files, open **Edit** to see the upload button
again. Check the name, file type and size, then select **Upload**. Files can be
up to 5 MB each. Availability depends on your plan.

{{ screenshot("upload", "Upload Attachment with the file name, type and size") }}

Open a file from the item's attachment list. Use **Delete Attachment** to remove
just that file. In the main menu, **Attachments** lists all items that have
files.

{{ screenshot("attachments", "Travel insurance item with a PDF and an image attached") }}

## Creating New Vaults

Use [shared vaults in a Space](../orgs/#creating-vaults) to share a collection
with other people. To organize items in My Vault, use [tags](#tags).
