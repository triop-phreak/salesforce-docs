---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3244dea9387f2789a5ac309613a5521b804907e6a709032fa6de6cc6daa4374b
title: Configure Access to Enablement Coaching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_configure_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_configure_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04cd56d11792dd73308acb3dac0be491d222e75eddf48f4161d24a3700da2ccd
description: Provide business admins, coaches, and coachees with the role-specific access required to participate in enablement coaching events. Create coach access from the standard field sales representative permission set so that only designated users can create and manage coaching events.
products:
  - Life Sciences
release: "264"
---
# Configure Access to Enablement Coaching

Provide business admins, coaches, and coachees with the role-specific access required to participate in enablement coaching events. Create coach access from the standard field sales representative permission set so that only designated users can create and manage coaching events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Assign Required Permission Sets to Business Admins

Give business admins the permissions required to configure and manage Enablement Coaching.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user with an administrator profile.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Select the Life Sciences Commercial Admin and Life Sciences Core permission sets, and click **Add**.
5. Save your changes.

## Assign Required Permission Sets to Coachees

Give coachees the permissions required to participate in Enablement Coaching events and complete evaluations.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Select the Life Science Field Sales Representative and Life Sciences Core permission sets, and click **Add**.
5. Save your changes.

## Configure Required Object Access for Coachees

Grant coachees read access to the Enablement Coaching objects used in their coaching events.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Edit the user profile.
3. In the Standard Object Permissions section, ensure that Read access is enabled for the following objects. If not, enable Read access.
    - Enablement Coaching
    - Enablement Coaching Attendee
    - Enablement Coaching Session

## Configure Required Field-Level Access for Coachees

Grant coachees access to view development plans and enter acknowledgement comments.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the Field Sales Representative profile, and click **Edit**.
3. In the Field-Level Security section, grant coachees edit access to the required fields of the Enablement Coaching object and Enablement Coaching Attendee object.
    - To allow coachees to view their development plans, click **View** next to the Enablement Coaching object, and grant read access to the Enablement Plan Comments field.
    - To allow coachees to enter acknowledgement comments, click **View** next to the Enablement Coaching Attendee object, and grant edit access to the Comments field.
4. Save your changes.

## Assign Required Permission Sets to Coaches

Give designated coaches the permissions to create and manage Enablement Coaching events.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Clone the Life Science Field Sales Representative permission set.
3. Open the new permission set, and then click **Object Settings**.
4. Select the Enablement Coachings object.
5. In the Object Permissions section, grant create, read, edit, and delete access.
6. Similarly, grant create, read, edit, and delete access for the Enablement Coaching Attendee and Enablement Coaching Session objects.
7. Go back to the Permission Set Overview page.
8. Click **System Permissions**, and then click **Edit**.
9. Enable the Manage Enablement Coaching permission.
10. Save your changes.
11. Assign the cloned permission set and the Life Sciences Core permission set to all the users who can coach employees.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Employees who are both coach and coachee in different coaching events require the permissions meant for both the personas.