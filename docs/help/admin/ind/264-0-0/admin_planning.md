---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fd0d9ef8fad0e73523da555a0bd0b06480ef29b92f459785dc5dea0c30c4768
title: Set Up Basics for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8228efa4d84b1a043d051837b5c403a8d4d30030fc0f167dc0981f8bb50668b3
description: Before you set up specific features in Health Cloud, perform basic setup tasks such as enabling person accounts and installing Omnistudio.
products:
  - Health
release: "264"
---
# Set Up Basics for Health Cloud

Before you set up specific features in Health Cloud, perform basic setup tasks such as enabling person accounts and installing Omnistudio.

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

- **[Verify Chatter Settings Are Enabled](https://help.salesforce.com/s/articleView?id=ind.enable_chatter_settings.htm&release=264.0.0&type=5)**  
    Chatter helps Health Cloud users collaborate in real time with Salesforce. It’s a fast, simple tool that enables users to talk to each other, work together, and share information.
- **[Verify Data Protection Details Are Available in Records](https://help.salesforce.com/s/articleView?id=ind.admin_make_data_protection_details_available_in_records.htm&release=264.0.0&type=5)**  
    To help maintain the privacy of your users’ data, verify that data protection details are available for lead, contact, and person account records.
- **[Set Up Person Accounts to Represent Health Cloud Members and Patients](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&release=264.0.0&type=5)**  
    Person accounts store information about specific people by combining certain account and contact fields into a single record. In Health Cloud, always model your patients or members as person accounts. You can’t fully use Health Cloud functionality if you don’t model your patients and members as person accounts. We also strongly recommend person accounts for providers who are their own independent entity with practicing rights at a number of locations.
- **[Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5)**  
    Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.
- **[Set Up Healthcare Providers](https://help.salesforce.com/s/articleView?id=ind.hc_provider_setup.htm&release=264.0.0&type=5)**  
    Set up records for healthcare providers such as the practitioners (people) who take care of patients and the facilities (organizations) where patients are cared for. Practitioners include doctors, nurses, physical therapists, and other clinical staff. Facilities include hospitals, clinics, labs, and other organizations.