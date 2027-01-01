---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5450655559953f8ed08f19e96c13ab2c7929b7ecf7fa8d6197770431029097d4
title: Configure the Appointment Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_appt_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 619fdadcfdfdcac8148f64165845f04c64662cd6e8e4ef85e17d2aab8c465b72
description: Complete these tasks to make it easy for support staff to work with the Appointment Manager in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Configure the Appointment Manager

Complete these tasks to make it easy for support staff to work with the Appointment Manager in Student Success Hub.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Allow the Appointment Manager to Pop Out](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_manager.htm&release=264.0.0&type=5)**  
    You can enable the Appointment Manager to pop out of the utility bar into its own window. Support staff can pop out the utility, arrange it onscreen wherever they like, and then pop it back into the utility bar or close the window when they're done.
- **[Expand the Appointment Manager](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_manager.htm&release=264.0.0&type=5)**  
    Working in the Appointment Manager can feel cramped, especially when managing appointments with multiple attendees. To give support staff a better experience viewing and editing appointment and attendee details, you can make the Appointment Manager bigger.
- **[Hide the Note Actions in the Appointment Manager](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_manager.htm&release=264.0.0&type=5)**  
    If you're using a custom object to manage support notes instead of using Salesforce Notes, then your support staff aren't using the Appointment Manager Action menus to add Notes. To prevent confusion, hide the Note Action menu options in the Appointment Manager.

## Allow the Appointment Manager to Pop Out

You can enable the Appointment Manager to pop out of the utility bar into its own window. Support staff can pop out the utility, arrange it onscreen wherever they like, and then pop it back into the utility bar or close the window when they're done.

Because the Appointment Manager is a custom utility, the pop-out option is available only if you activate the critical update, Utility Bar: Enable Pop-Out for Custom Utilities. Review the critical update and see [Using Pop-Out Utilities](https://help.salesforce.com/articleview?id=sforce_api_console_lightning_utility_popout.htm) in Salesforce Help for setup details.

## Expand the Appointment Manager

Working in the Appointment Manager can feel cramped, especially when managing appointments with multiple attendees. To give support staff a better experience viewing and editing appointment and attendee details, you can make the Appointment Manager bigger.

1. From Setup, search for and then select **App Manager**.
2. Click the action menu for Student Success Hub and select **Edit**.
3. Select **Utility Items (Desktop Only)** from the App Settings menu.
    
    By default, the Appointment Manager is 720 by 480 pixels. Try starting with an increase of 50 percent (width) and 25 percent (height).
4. In the Appointment Manager properties, change Panel Width to **1080** and Panel Height to **600**.
5. Save your changes.
6. Back in the Student Success Hub app, see how the Appointment Details and Attendee Snapshot panels look in the Appointment Manager (you may have to refresh the page and reopen the Appointment Manager). Adjust the utility's size as needed.

## Hide the Note Actions in the Appointment Manager

If you're using a custom object to manage support notes instead of using Salesforce Notes, then your support staff aren't using the Appointment Manager Action menus to add Notes. To prevent confusion, hide the Note Action menu options in the Appointment Manager.

1. From Setup, search for and then select **Custom Settings**.
2. Next to SSH Hierarchy Settings, click **Manage**.
3. Click **Edit**, then select **Disable Enhanced Notes**.
4. Save your changes.
5. Verify in the Appointment Manager that the Add Note action no longer appears in the Action menu for an attendee. Also verify that Add Note for All Attendees no longer appears in the Action menu for the appointment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note If you disable the actions that create Salesforce Notes in the Appointment Manager, then you likely don't want to allow access to these Notes anywhere in the Student Success Hub app, including the Notes related list on the Student Record Case, the Notes tool in the utility bar, and the Notes item in the app navigation menu.