---
title: Spaces & Shared Vaults
weight: 4
icon: space
description: How to create and manage Spaces and share data via shared vaults.
---

{% from "components/screenshot.njk" import screenshot %}

A Space lets people share vaults while keeping their own Padloc accounts and
master passwords. For example, everyone in a household can read the logins in a
subscriptions vault while only two people can update them.

Got an invitation? [Accept your invite](#accepting-an-invite). If you own the
Space, [send an invite](#adding-new-members) and then
[confirm membership](#confirming-membership) once the recipient accepts.

<span id="creating-an-organization"></span>

## Creating a Space

Open the main menu and choose **Create Shared Space**. If you already belong to
a Space, choose **New Space**. You can own a Space even if you're a regular
member of another one. Creation depends on your plan and server settings.

On a phone, if you don’t manage any Spaces yet, you can also tap **Spaces** in
the bottom bar and choose **Create Shared Space** when available.

Enter a name people will recognize and select **Create Space**.

## Opening a Space

Expand the Space in the main menu to see your shared vaults. If no vaults are
listed, ask the owner or an admin to [grant you access](#managing-access).

Owners and admins can choose **Manage** under the Space or use **Spaces** in the
bottom bar on a phone. Choose **Members**, **Vaults** or **Groups** and use the
magnifying glass to narrow a long list.

## Members

Open **Members** and select a person. The list summarizes group memberships and
directly assigned vaults. **No access** marks someone without assignments. Open
the person to see the full list if a row is shortened.

{{ screenshot("member", "A member's Groups and Vaults tabs with current group memberships") }}

### Roles

-   The **owner** manages invitations, membership, roles and Space settings.
-   **Admins** manage groups, shared vaults and access.
-   **Members** use the vaults assigned to them directly or through groups.

A management role and permission to read a vault are separate. Check the vault
assignments before sharing anything sensitive.

<span id="step-1%3A-send-invite"></span>

### Adding New Members

As the Space owner, open **Manage**, select the envelope to open **Invites** and
choose **+**. Enter up to 50 email addresses separated by commas or spaces and
select **Submit**.

{{ screenshot("invite", "Invite New Members with an email field and recipient counter") }}

Open each invitation to see its confirmation code and time remaining. Padloc
emails the link to the recipient. Give each person their own code separately,
for example by phone. If the invite expires, choose **Resend** and share the new
code. Choose **Delete** to withdraw an invitation.

<span id="step-2%3A-accept-the-invite"></span>

### Accepting an invite

1. Follow the link in the invitation email. Sign in with the address that
   received the invite or [create an account](../create_account/) with that
   address.
2. In the **Invite** dialog, check the sender's name, email and Space. Ask the
   owner for the confirmation code. If you verified your email during signup,
   that verification code was only for setting up your account.
3. Enter the owner's code and choose **Accept Invite**. The owner still needs to
   [confirm your membership](#confirming-membership). Padloc will notify you
   when you're added.

Choose **Not Now** to close the dialog without declining. You can reopen it from
the email or [find it in Padloc](#finding-invites) before it expires.

<span id="step-3%3A-confirm-membership"></span>

### Confirming membership

As the owner, open the **Accepted** invitation. The recipient's name, if
available, and email now appear in place of the code. Check the address and
Space, then choose **Add Member**.

<span id="step-4%3A-adjust-role-and-permissions"></span>

Padloc opens the new member's details. Use **Groups** to add them to a group or
**Vaults** to assign direct access. Save your changes. Joining a Space alone
doesn't grant access to its vaults.

### Finding invites

When you need to act, an envelope appears at the bottom right of the expanded
menu. Its count includes invites you can accept and memberships you can confirm
as an owner. Expired invites don't count. Select the envelope to open a single
invite or choose one from the list. On a phone, tap **Spaces** in the bottom bar
and select the invite. Its badge counts the same actions.

To check an invite you sent, open **Manage → Invites** for that Space. The
envelope there counts only invites awaiting your confirmation in that Space. The
full list also shows invites waiting for a response and expired invites.

### Deleting Members

Open the member's **…** menu and choose **Remove**. Confirm that you want to
remove their membership. Their personal Padloc account remains intact.

### Suspending and Un-suspending Members

As owner, choose **… → Suspend** to pause access. To restore access, choose
**Unsuspend**. Complete the membership confirmation process with the member and
choose **Confirm** on the accepted request under **Invites**.

### Make Someone an Admin

Open the member's **…** menu and select **Make Admin**. Use **Remove Admin** to
return them to regular membership.

### Transfer Ownership

Open the intended owner's member record, choose **… → Make Owner** and check the
recipient carefully before confirming. The new owner takes control of membership
and Space settings.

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
permissions assigned separately and remain in the Space.

### Duplicating Groups

Choose **… → Duplicate**. Give the copy a distinct name, check both its members
and vault permissions, and save.

<span id="renaming-your-organization"></span>

## Renaming your Space

As owner, open the cog beside the Space name and choose **Change Space Name**.
This is separate from your personal settings.

## Rotating Cryptographic Keys

If you suspect the owner's keys were compromised, review **Rotate Cryptographic
Keys** in Space settings. Rotation suspends every other member. Plan to
[reconfirm their memberships](#suspending-and-un-suspending-members) before
proceeding.

<span id="deleting-an-organization"></span>

## Deleting a Space

Choose **Delete Space** in Space settings and follow the confirmation prompts.
This permanently erases the Space's shared vaults and data. Members keep their
own accounts and private vaults.

## Directory Sync

When available for your Space, **Settings → Directory Sync** connects a
SCIM-compatible identity provider to Padloc to synchronize members and groups.
This is a Space setting, separate from your personal account settings.

The Space owner can select **Enable Directory Sync** and confirm the prompt.
Padloc then displays a **Tenant URL** and **Secret Token**. Click either value
to copy it and use it in your identity provider's SCIM provisioning
configuration. Treat the token as a credential and keep it private.

Directory sync requires support and configuration on the Padloc server as well
as in the identity provider. Feature availability can vary by plan or hosting
setup. Disabling it stops automatic synchronization and provisioning of members.
Review vault permissions separately.
