---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b68aa77ccc70576006c9dd780a4fc2ab5cacb954c64b14ca9d1472cb6ef26952
title: Add a Patient to a Waitlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_waitlist_management_add_patient_to_waitlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_waitlist_management_add_patient_to_waitlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589514ed6e4d25d8157700a2362d9da5ccce40c6a5d127861d535b5f92f486d8
description: Add patients to a waitlist so that they can receive appointment invitations for canceled service appointments. You can add patients to a waitlist from the Waitlist Participants page or from a waitlist’s Related tab. Ensure patients have the correct permissions to respond to waitlist appointment invitations in your self-scheduling portal.
products:
  - Health
release: "264"
---
# Add a Patient to a Waitlist

Add patients to a waitlist so that they can receive appointment invitations for canceled service appointments. You can add patients to a waitlist from the Waitlist Participants page or from a waitlist’s Related tab. Ensure patients have the correct permissions to respond to waitlist appointment invitations in your self-scheduling portal.

1. From the App Launcher, find and select **Waitlist Participants**.
2. Click **New**.
3. In Participant, find and select a patient account.
4. In Waitlist, select a waitlist.
5. Leave Status as Unassigned. The Start Waitlist Management flow uses the Unassigned status to determine which patient from the waitlist receives an appointment invitation.
6. Optionally, add a work type and service resource. You’re required to enter a work type and service resource for the waitlist record. If you enter them for the waitlist participant, they must match the selected waitlist.
7. Optionally, select an existing service appointment scheduled for the patient.
8. Save your changes. The patient is now on the waitlist.
9. Assign waitlist patients to the profile.
    1. From the patient’s person account record, click **Enable Customer User**.
    2. In Profile, select the profile that gives patients access to Waitlist Management.
    3. Make sure the user has an email address.
    4. Select **Generate new password and notify user immediately**.
    5. Save your changes.

The patient can change their password and use their account to log into the self-scheduling portal and accept or decline waitlist appointment invitations.