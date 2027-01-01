---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be5974229babdb9b8f25c83a00fddc9164327d6645a25091ef361ddd0cf562cc
title: Set Up Data in Your Salesforce Field Service Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_set_up_data_in_your_salesforce_field_service_org__289216.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511cd40d6a74715bfd6892f069408313c49513cdb0c2e4f2a7dbcf313076d0c2
description: To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Data in Your Salesforce Field Service Org

To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.

To set up the Energy & Utilities Contact Center Console application for booking field service appointments, complete these tasks:

## Set Up Service Territories and Operating Hours for Energy & Utilities

Create service territories to track the places where your team performs field service work and assign regular operating hours to each service territory.

1. From the App Launcher, find and select **Field Service Admin**.
2. Select the **Field Service Settings** tab.
3. On the Getting Started page, click **Go to Guided Setup**.
4. Click **Create Service Territories**.
5. Add a service territory name , and then add the details about the territory such as operating hours and territory address.
    
    You can add one or more service territory names along with the details of your team's work locations.
6. If necessary, create operating hours for your team:
    
    - From the Guided Setup, go to **Customize Appointment Booking** and select **New Operating Hours**.
    - Enter the name, working days and time slots.
    - Click **Save**.
7. Select the time zone in which you want your team to operate.
    
    - Go to the **Operating Hours** tab and select the operating hours that you created.
    - Edit the record and choose the required **Time Zone**.
    - Click **Save**.

[Configure Work Types and Skills for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

## Configure Work Types and Skills for Energy & Utilities

Configure Work Types to create standard templates for your field service work.

Before You Begin

- [Set Up Service Territories and Operating Hours for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

1. In the App Launcher, open **Field Service Admin**.
2. Select the **Field Service Settings** tab.
3. On the Getting Started page, click **Go to Guided Setup**.
4. Click Create Work Types and Skills.
5. Enter the new skill and click **Add**. Specify the skill details such as description, due date, estimated duration, duration type, and other skill requirements.

[Create Service Resources for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

## Create Service Resources for Energy & Utilities

Service Resources are users or a group of users who perform the actual fieldwork. Create service resources to assign service appointments to them.

Before You Begin

- [Configure Work Types and Skills for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

1. In the App Launcher, open **Field Service Admin**.
2. Select the **Field Service Settings** tab.
3. On the Getting Started page, click **Go to Guided Setup**.
4. Click **Create Service Resources**.
5. Add a user and territory.
    
    A service territory member record is created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note
    
    Make sure that the time zone on the user record is the same as the territory's operating hours. Also, the user must have a Field Service Resource permission set assigned.
6. Go to the **Service Resource** tab, and open the service resource record.
7. In the Related tab, assign skills to the resource:
    
    - Under Skills, click **New**.
    - Assign the skill and the skill level.
    - If necessary, enter the start and end date.
    - Click **Save**.

[Add Operating Hours and Entitlement for Accounts for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

## Add Operating Hours and Entitlement for Accounts for Energy & Utilities

Operating hours indicate when the customer allows service appointments. Entitlements determine the level of support for which the customer is eligible.

Before You Begin

- [Add Operating Hours and Entitlement for Accounts for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_data_in_your_salesforce_field_service_org__289216.htm&release=264.0.0&type=5 "To assign appointments Field Service, set up service territories, assign operating hours, create shifts to assign resources, configure work type templates, and create your service resources to assign appointments.")

Repeat these steps for all your customer accounts. To learn more about adding operating hours to accounts and other objects, see [Guidelines for Creating Operating Hours for Field Service](https://help.salesforce.com/s/articleView?id=fs_oh_considerations.htm&type=5&language=en_US).

To add the entitlements to a customer account:

1. In the App Launcher, open **Energy Utility Console**.
2. Select the account to which you want to add operating hours, and then go to the **Details** tab.
3. Edit the Operating Hours field and select the relevant operating hours.
4. Click **Save**.