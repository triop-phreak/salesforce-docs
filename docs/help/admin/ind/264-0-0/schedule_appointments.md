---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df13e9bd211819a8f89b087d4b9c4aecdb71b8bcfcf8809eabd50e24125b809
title: Schedule an Appointment with a Single Provider or Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/schedule_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.schedule_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43afd9f3191db4b526e775d4ea6687cd9557f409c64dfff87e6b20795d5e3d37
description: Schedule an appointment with a single provider or asset using the Single-Resource Appointment option on the Appointment Management console.
products:
  - Health
release: "264"
---
# Schedule an Appointment with a Single Provider or Asset

Schedule an appointment with a single provider or asset using the Single-Resource Appointment option on the Appointment Management console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236202e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236202e69 ">To schedule an appointment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236202e69 ">Health Cloud Appointment Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236202e69 ">To use the home page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236202e69 ">
              <p>Omnistudio User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Omnistudio Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If your org checks patient prerequisites for an appointment, a message alerts you if the patient doesn’t meet the required criteria.

If your org has appointment guidance, click it to walk through the steps of selecting the correct visit type and provider for a patient’s appointment. If you’re scheduling several related appointments, book all of them at once.

1. From the patient’s account page or on a clinical service request page, open the Appointment Management console.
2. If your console shows an appointment list, click **Schedule Appointments**.
3. If your console shows the Single-Resource Appointment option, click **Start Appointment Scheduling**. This option is recommended if you want to schedule an appointment with one provider or one asset.
4. Select a visit type. Ask your patient about the purpose of the appointment. The patient’s answer helps you choose the correct visit type.
5. Verify the Scheduling Mode is set to Single Resource Appointment.
6. If your org is configured for provider and asset scheduling, select which resource to schedule the appointment with.
    
    To book multiple resources, for Scheduling Mode, select **Multi-Resource Appointment**. Or click **Add Resources** on a search result.
    
    If you're scheduling a single resource, search results show the most suitable resources for the appointment.
    
    By default, provider results are sorted by recommended provider—assigned providers are shown at the top, followed by past providers, and then new providers. An assigned provider provides primary care to the patient. You set up the primary care provider designation in healthcare practitioner facility records. A past provider provided any other care to the patient. For a new patient, only new providers appear.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Up to 25 providers are shown on the first page. If your patient prefers a provider who doesn’t appear in the search results, use the left panel to search for them.
    
    If Einstein Discovery is set up, some visit times for providers are highlighted. The patient is most likely to attend their appointment at these times. Available times for assets aren’t highlighted.
7. Gather the patient’s preferences for day, time, provider or asset, and distance. By default, providers within 5 miles of the patient’s mailing address are shown.
8. In Time Zone, select the patient’s time zone if it's different from your time zone.
9. Select a time.
10. Narrow the search results by applying relevant filters.
    
    Intelligent Appointment Management starts searching for available providers as soon as you enter a specialty, provider name, or facility name preference. It starts searching for available assets as soon as you select a work type and enter an asset preference other than asset category or facility address.
11. Review the new appointment.
    
    To add non-bookable assets such as a wheelchair or cane to an appointment, select **Add Assets**. Then look up and select up to five assets.
    
    Add extra details in the **Comments** field.
12. Save your changes.

#### See Also

- [Schedule an Appointment with Multiple Resources](https://help.salesforce.com/s/articleView?id=ind.hc_appointments_multi_resource.htm&release=264.0.0&type=5 "Ensure that all relevant resources are available for patient appointments. Use the Multi-Resource Appointment option on the Appointment Management console to schedule an appointment with two providers or with a single provider and a single asset. Find the common open time slots for selected providers, clinics, rooms, equipment, or other assets. Designate provider attendance as mandatory or optional, and conveniently book all the resources at the same time.")