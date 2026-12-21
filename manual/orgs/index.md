---
title: Organizations & Shared Vaults
weight: 4
icon: users
description:
    How to create and manage organizations and share data via shared vaults.
---

{% from "components/screenshot.njk" import screenshot %}

An organization lets you share vaults without sharing a master password. For
example, give everyone in a household read access to a subscriptions vault and
let two people update the logins.

Expand the organization in the main menu and choose **Manage**. On a phone, the
organization button is also available in the bottom bar. The management view is
available to owners and admins. Choose **Members**, **Vaults** or **Groups** to
change what you're managing. Use the magnifying glass to narrow a long list.

## Creating an organization

Choose **New Organization** in the menu. Follow any plan or billing prompts for
your account. When asked for a name, choose one your members will recognize and
select **Create**. Available features depend on your plan and server.

{{ screenshot("new-org", "Create Organization with a name field and Create and Cancel buttons") }}

## Members

Open **Members** and select a person. The list summarizes group memberships and
directly assigned vaults. **No access** marks someone without assignments. Open
the person to see the full list if a row is shortened.

{{ screenshot("member", "A member's Groups and Vaults tabs with current group memberships") }}

### Roles

-   The **owner** manages invitations, membership, roles and organization
    settings.
-   **Admins** manage groups, shared vaults and access.
-   **Members** use the vaults assigned to them directly or through groups.

A management role and permission to read a vault are separate. Check the vault
assignments before sharing anything sensitive.

### Adding New Members

#### Step 1: Send Invite

As owner, select the envelope to open **Invites**, then choose **+**. Enter up
to 50 email addresses separated by commas or spaces and select **Submit**.

{{ screenshot("invite", "Invite New Members with an email field and recipient counter") }}

Select an invitation to see its confirmation code and remaining time. Give each
recipient their own code through a separate channel, such as a phone call. Use
**Resend** if needed, or **Delete** to withdraw an invitation.

{{ screenshot("invitation", "A pending invitation with its confirmation code and expiration time") }}

#### Step 2: Accept The Invite

The recipient follows the email link, signs in with the invited address or
[creates an account](../create_account/), then enters the code provided by the
owner.

#### Step 3: Confirm Membership

Return to **Invites**, open the accepted invitation and check the email before
choosing **Add Member**. Accepting the email alone doesn't finish enrollment.

#### Step 4: Adjust Role and Permissions

Open the person under **Members**. Use **Groups** to add them to a group or
**Vaults** to assign direct access. Save your changes. Reserve admin rights for
people who need to manage the organization.

### Deleting Members

Open the member's **…** menu and choose **Remove**. Confirm that you want to
remove their membership. Their personal Padloc account remains intact.

### Suspending and Un-suspending Members

As owner, choose **… → Suspend** to pause access. To restore access, choose
**Unsuspend**. Complete the membership confirmation process with the member and
confirm the accepted request under **Invites**.

### Make Someone an Admin

Open the member's **…** menu and select **Make Admin**. Use **Remove Admin** to
return them to regular membership.

### Transfer Ownership

Open the intended owner's member record, choose **… → Make Owner** and check the
recipient carefully before confirming. The new owner takes control of membership
and organization settings.

## Vaults

Open **Vaults** to see item, viewer and editor counts. Editors can also read
items, so the viewer count includes editors.

### Creating Vaults

Select **+**, enter the vault name and give at least one member or group access.
Include yourself if you need to open the vault. Select **Save**.

{{ screenshot("new-vault", "New vault editor with the name input and access controls") }}

### Editing Vaults

Select a vault and use **… → Rename** to change its name. Review the access tabs
and save any changes.

### Deleting Vaults

Choose **… → Delete** and type `DELETE` when prompted. This permanently deletes
the vault and its contents for everyone. Move any items you need to keep first.

### Managing Access

**Write** allows reading and changing items. **Read** allows viewing them. **No
access** removes that assignment. Check the other assignments too, especially
when someone belongs to several groups.

#### Assigning Individual Members

Select a vault and open **Members**. Find the person and change the permission
beside their name. Save your changes. You can also start from **Members**,
choose a person and open **Vaults** to review several vaults at once.

{{ screenshot("vault-members", "Member permissions for the Developer Tools vault") }}

Group access sets a minimum. If Engineering has **Write**, a member of
Engineering can't be reduced to **Read** just for that person. The permission
menu omits unavailable choices. Check the group named below the row. Change the
group permission for everyone or remove the person from that group and assign
the access they need separately.

#### Assigning Groups

On plans with groups, open the vault's **Groups** tab. Select a permission
beside each group and save. Before removing group access, check whether members
still have direct access or access through another group.

{{ screenshot("vault", "The Groups tab with Write and No access choices for a shared vault") }}

## Groups

Use a group to give several people the same access. If your plan doesn't include
groups, assign members directly.

### Creating Groups

Open **Groups**, select **+** and name the group. Add people under **Members**,
choose permissions under **Vaults** and select **Save**.

{{ screenshot("group", "Engineering group with a searchable member list and a Vaults tab") }}

### Editing Groups

Select a group. Use **+** or the **Add Members** section to find people, or
remove people from the current list. Switch to **Vaults** to review the
permissions everyone in the group receives. Save your changes. Use **… →
Rename** to change the group's name.

### Deleting Groups

Choose **… → Delete** and confirm. Review access afterward. Members keep
permissions assigned separately and remain in the organization.

### Duplicating Groups

Choose **… → Duplicate**. Give the copy a distinct name, check both its members
and vault permissions, and save.

## Renaming Your Organization

As owner, open the cog beside the organization name and choose **Change
Organization Name**. This is separate from your personal settings.

{{ screenshot("org-settings", "Organization settings for key rotation, renaming and deletion") }}

## Rotating Cryptographic Keys

If you suspect the owner's keys were compromised, review **Rotate Cryptographic
Keys** in organization settings. Rotation suspends every other member. Plan to
[reconfirm their memberships](#suspending-and-un-suspending-members) before
proceeding.

## Deleting An Organization

Choose **Delete Organization** in organization settings and follow the
confirmation prompts. This permanently erases the organization's shared vaults
and data. Members keep their own accounts and private vaults.

## Directory Sync

When available for your organization, **Settings → Directory Sync** connects a
SCIM-compatible identity provider to Padloc to synchronize members and groups.
This is an organization setting, separate from your personal account settings.

The organization owner can select **Enable Directory Sync** and confirm the
prompt. Padloc then displays a **Tenant URL** and **Secret Token**. Click either
value to copy it and use it in your identity provider's SCIM provisioning
configuration. Treat the token as a credential and keep it private.

Directory sync requires support and configuration on the Padloc server as well
as in the identity provider. Feature availability can vary by plan or hosting
setup. Disabling it stops automatic synchronization and provisioning of members;
it does not replace the vault access permissions described above.
