---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82daa898885e4302bc124970b92a5bb0ed8b33b24d9bcd17cbf06d2b745b30c8
title: Add Meter Readings for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_add_meter_readings_for_energyutilities_customers_287605.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_add_meter_readings_for_energyutilities_customers_287605.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 570108f390041774fde76be566e9980af36045673d194b85325dcad036b7a300
description: Enter meter readings manually for one or more services at the customer’s premises. Customers generally provide meter readings themselves but the readings can also be determined by field agents or manual estimates.
products:
  - Energy and Utilities
release: "264"
---
# Add Meter Readings for Energy & Utilities Customers

Enter meter readings manually for one or more services at the customer’s premises. Customers generally provide meter readings themselves but the readings can also be determined by field agents or manual estimates.

After the readings are captured, they are validated and sent to the backend billing or metering system. The validation is performed against an expected read range - a high and low value, provided by the backend billing or metering system

The meter reading that you obtained from the customer should fall within this range. If the meter reading is out of range, you will see a warning message which you can override.

Process Flow

![Validated Meter Reading Process Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/engy_-_validated_meter_reading.png)

This process can start from another process (e.g. Dispute Bill), or as a result from a customer interaction by the customer service agent in the call center. The meter information is checked for accuracy and validity (meter location, metered service, and serial number). The meter type and meter location information are used to determine if the customer needs to provide access to the meter.

If access is required, a process step presents available appointments (requires integration to resource planning and scheduling system). The customer selects the preferred appointment, and a case is created in with relative details for meter reading task.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer account page, select **Add Meter Read** from the Actions menu.
3. On the Premises Selection page, select the premises for which the customer wants to provide the meter reading.
    
    ![The premises for which the customer wants to provide the meter reading.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_meter_read_.png)
4. Click **Next**.
5. On the Enter Meter Read page, specify the meter reading in the **Reading** field for each Service to which the customer is subscribed.
    
    ![The meter reading in the ​Reading​​ field for each Service to which the customer has subscribed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_meter_read___screen2.png)
    
    - Service - List of services to which the customer is contracted to receive.
    - Meter Id - Meter ID of individual service.
    - Read Date - Date on which the meter reading is provided.
    - Reading - Enter the reading provided by the customer.
    - Expected Range - Expected range against which the entered meter reading is validated
    
    If the entered meter reading does not fall within the expected range, a warning message is displayed.
6. Click **Submit**.
7. Click **Finish**.

See Also:

- [File a Complaint on Behalf of an Energy & Utilities Customer](https://help.salesforce.com/s/articleView?id=ind.energy_t_file_a_complaint_on_behalf_of_an_energyutilities_customer_287658.htm&release=264.0.0&type=5 "You can file a complaint on behalf of a customer. Each complaint has a priority, subject, and a detailed description. The priority of the complaint can be high, medium, or low. When you file a complaint, you can include a billing statement, statement line item, or a meter reading.")