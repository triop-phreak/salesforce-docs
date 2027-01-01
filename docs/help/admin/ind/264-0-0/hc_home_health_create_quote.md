---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5bbc8a09d00d5b5747b9f1306e70f8400517e82387c1f0a2bc02bf769a37fdb
title: Create a Quote for Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_create_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_create_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bbef41f9154c368992c6615c71bda8008d18db0785118fbba17d0339335b3a1
description: As a care coordinator, you can swiftly generate accurate quotes for your patient's home healthcare visits and services.
products:
  - Health
release: "264"
---
# Create a Quote for Home Visits

As a care coordinator, you can swiftly generate accurate quotes for your patient's home healthcare visits and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186409e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186409e62 ">To create quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186409e62 ">Home Health Quote</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can create quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Quote tab, click **Create Quote**.
4. Select the patient location where the visit is to be performed.
5. Add the quote details.
    1. Enter a name for the quote.
    2. Select the price book to be used for home healthcare visits.
6. If the quote has a source reference, specify the source details.
    1. In Source Reference, select **Opportunity**.
    2. Select the associated opportunity.
        
        The description of the opportunity record is auto populated.
7. Add the visit details.
    1. Select **Start of Care** or **Recurring** as the visit type.
    2. Select the territory of the care resource.
8. Add the service details.
    1. Select a service type.
        
        Home Health lists the skills associated with the service type.
    2. To add a related service, select **Include Related Services**, and then select another service type.
9. In the Visit Time Details section, select the visit date and visit time.
    - If you know the specific scheduling time for the visit, select **Exact Time Slot** as the scheduling preference, and then select the start time and end time.
    - If you know the time slots that the patient is available for a visit, select **Operating Hours** as the scheduling preference, and then select an operating hour.
10. If you’re creating a quote for recurring visits, specify how often the visits recur. In Frequency, select **Daily**, **Weekly**, or **Monthly**.
    - For Daily, specify the days on which the visits recur. For example, every day, every alternate day, or every third day.
    - For Weekly, specify the days of the week on which the visits recur. For example, every Monday, Wednesday, Friday of every week, every Monday and Thursday, or every alternate week.
    - For Monthly, specify which day of the month the visits recur. For example, every first Monday of the month or every fifth day of every month.
    - Depending on the patient's requirement, select either the end date of the recurrence period or enter the number of recurring visits.
11. To cover service add-ons such as inventory or travel as part of the quote, select **Include Service Add-ons**.
12. Click **Create**.

Home Health creates the quote for the patient. Proceed to calculate the final budget and get an approval from the patient for the final budget.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)