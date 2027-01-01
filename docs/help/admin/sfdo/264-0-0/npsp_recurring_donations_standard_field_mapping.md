---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7751bc12946b3add9c73e8eeca7758747125f255a982021223293d7fdd0d42
title: Standard Field Mapping for Legacy Recurring Donations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_recurring_donations_standard_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_recurring_donations_standard_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cf23f5b19d7bdb7eea5fd136bf3fe861f27c00fc1106dc0c385570edff42e4c
description: When NPSP creates child Opportunity records for a Recurring Donation, it copies the value of several fields from the Recurring Donation onto the Opportunity records. This is a big time saver, as it means you don't have to manually enter values for all those fields on each Opportunity record.
products:
  - Nonprofit
release: "264"
---
# Standard Field Mapping for Legacy Recurring Donations

When NPSP creates child Opportunity records for a Recurring Donation, it copies the value of several fields from the Recurring Donation onto the Opportunity records. This is a big time saver, as it means you don't have to manually enter values for all those fields on each Opportunity record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note As of April 29th, 2020, Nonprofit Success Pack offers a new version of Recurring Donations. For instructions on using this new version, see the [Enhanced Recurring Donations Upgrade Guide](https://help.salesforce.com/s/articleview?id=sfdo.npsp_enhanced_rd_upgrade_guide.htm). If you're unsure which version of Recurring Donations you're using, see [Which Version of Recurring Donations Am I Using?](https://help.salesforce.com/s/articleview?id=sfdo.npsp_which_version_of_rds_am_i_using.htm)

- **[Standard Field Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_recurring_donations_standard_field_mapping.htm&release=264.0.0&type=5)**  
    This table describes how NPSP maps fields from the Recurring Donation to its child Opportunity records when the Recurring Donation is first created.
- **[Custom Field Mapping](https://help.salesforce.com/s/articleView?id=sfdo.npsp_recurring_donations_standard_field_mapping.htm&release=264.0.0&type=5)**  
    It's great that NPSP automatically copies key information from standard Recurring Donation fields to Opportunity fields. But what if you want to map custom fields as well? You're in luck because NPSP lets you do just that!

## Standard Field Mapping

This table describes how NPSP maps fields from the Recurring Donation to its child Opportunity records when the Recurring Donation is first created.

If you edit the Recurring Donation record, **NPSP deletes and re-inserts any related open stage Opportunity records**, which can result in lost data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note For a refresher on what Open Ended and Fixed Length Recurring Donations are, refer to [Recurring Donations: Overview and Setup](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_legacy_recur_donation.htm&release=264.0.0&type=5 "Create either open-ended or fixed-length recurring donations to track a donor's intent to give regularly into the future. These records are named automatically.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:22.22222222222222%">
            <col style="width:22.22222222222222%">
            <col style="width:33.33333333333333%">
            <col style="width:22.22222222222222%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22964e105">
                <strong>Recurring Donation Field</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22964e110">
                <strong>Opportunity Field</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22964e115">
                <strong>Explanation</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22964e120">
                <strong>Open Ended/ Fixed Length</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Created By</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Created By</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <span id="npsp_standard_field_mapping__guid-23287249-3c79-44d7-8995-e3636e86f47f"><a name="npsp_standard_field_mapping__guid-23287249-3c79-44d7-8995-e3636e86f47f"><!-- --></a>NPSP</span> copies the value of the Created By field from the Recurring Donation to the Opportunity records.
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Owner</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Owner</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <span id="npsp_standard_field_mapping__guid-7edb07b4-db28-4c27-8843-04b2a45840ae"><a name="npsp_standard_field_mapping__guid-7edb07b4-db28-4c27-8843-04b2a45840ae"><!-- --></a>NPSP</span> copies the value of the Owner field from the Recurring Donation to the Opportunity records.
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Organization</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Account Name</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>
                  <span id="npsp_standard_field_mapping__guid-3125944e-a652-4d85-8e1e-7f643502c175"><a name="npsp_standard_field_mapping__guid-3125944e-a652-4d85-8e1e-7f643502c175"><!-- --></a>NPSP</span> copies the Organization name from the Recurring Donation to the Account Name field on the Opportunity records.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the Recurring Donation Organization field is blank and the Contact field is populated, <span id="npsp_standard_field_mapping__guid-0473dcac-a8cf-4d42-abda-77af4fc38d2f"><a name="npsp_standard_field_mapping__guid-0473dcac-a8cf-4d42-abda-77af4fc38d2f"><!-- --></a>NPSP</span> copies that Contact's Account to each Opportunity's Account Name.</div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Contact</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Primary Contact</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>
                  <span id="npsp_standard_field_mapping__guid-2360be17-1678-4533-81f7-6b5868227586"><a name="npsp_standard_field_mapping__guid-2360be17-1678-4533-81f7-6b5868227586"><!-- --></a>NPSP</span> copies the value of the Contact field on the Recurring Donation to the Primary Contact field on the Opportunity records.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the Recurring Donation Organization field is blank and the Contact field is populated, <span id="npsp_standard_field_mapping__guid-3576cef2-f096-4d8f-9941-f4abc0b42e72"><a name="npsp_standard_field_mapping__guid-3576cef2-f096-4d8f-9941-f4abc0b42e72"><!-- --></a>NPSP</span> copies that Contact's Account to each Opportunity's Account Name.</div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Date Established</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Close Date</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>
                  <span id="npsp_standard_field_mapping__guid-e00ffcbe-8e7b-4c91-8bdc-1da607e22c7f"><a name="npsp_standard_field_mapping__guid-e00ffcbe-8e7b-4c91-8bdc-1da607e22c7f"><!-- --></a>NPSP</span> copies the value of the Date Established field on the Recurring Donation to the <strong>first</strong> Opportunity's Close Date field.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the Next Donation Date on the Recurring Donation record is populated, <span id="npsp_standard_field_mapping__guid-d8480609-6dba-45a2-a17d-846d506fbde8"><a name="npsp_standard_field_mapping__guid-d8480609-6dba-45a2-a17d-846d506fbde8"><!-- --></a>NPSP</span> copies the Next Donation Date instead of Date Established to the first Opportunity's Close Date field. </div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Next Donation Date</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Close Date</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <span id="npsp_standard_field_mapping__guid-b15ffcc4-7ae3-4ff8-85c8-e45e6cb35dab"><a name="npsp_standard_field_mapping__guid-b15ffcc4-7ae3-4ff8-85c8-e45e6cb35dab"><!-- --></a>NPSP</span> copies the Next Donation Date from the Recurring Donation to the first Opportunity's Close Date field.
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Installment Period</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Close Date</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <span id="npsp_standard_field_mapping__guid-1739435b-a72c-421f-a5c0-cee33564b6ec"><a name="npsp_standard_field_mapping__guid-1739435b-a72c-421f-a5c0-cee33564b6ec"><!-- --></a>NPSP</span> uses the Installment Period on the Recurring Donation to calculate Close Dates for all Opportunities after the first one. For example, if the Installment Period is monthly, and the Next Donation Date is 2/1/18, the first Opportunity's Close Date will be 2/1/18 and the next Opportunity's Close Date will be 3/1/18.
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Amount</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Amount</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">For Open-Ended Recurring Donations, the value in the Amount field is copied to each Opportunity record.</td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Open Ended</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Amount</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Amount</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>For Fixed-Length Recurring Donations, the Opportunity Amount depends on the value of both the Schedule Type and Installments fields. </p>
                <p>If Schedule Type is set to <strong>Multiply By</strong>, then all related Opportunities inherit the same value as the Recurring Donation Amount.</p>
                <p style="margin-bottom:0;"> If Schedule Type is set to <strong>Divide By</strong>, then all related Opportunities inherit an equal fraction of the Recurring Donation Amount. For example, if a Recurring Donation Amount is $2400, and the Installments field is set to 12, <span id="npsp_standard_field_mapping__guid-9fb3dc81-dcb4-4d9f-8cf9-921c68407c0a"><a name="npsp_standard_field_mapping__guid-9fb3dc81-dcb4-4d9f-8cf9-921c68407c0a"><!-- --></a>NPSP</span> sets the amount of each Opportunity to $200.</p>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Fixed Length</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Campaign</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Primary Campaign Source</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>
                  <span id="npsp_standard_field_mapping__guid-7741552b-f2b1-49f8-ad4c-6b88cc8886f1"><a name="npsp_standard_field_mapping__guid-7741552b-f2b1-49f8-ad4c-6b88cc8886f1"><!-- --></a>NPSP</span> copies the value of the Campaign field on the Recurring Donation to the Primary Campaign Source field on the Opportunities.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the <strong class="uicontrol">Add Campaign to All Opportunities</strong> option is selected in <span class="menucascade"><strong class="uicontrol">NPSP Settings</strong> | <strong class="uicontrol">Recurring Donations</strong></span>, <span id="npsp_standard_field_mapping__guid-0f77b6dc-d696-4c10-a275-0b9c80d832d0"><a name="npsp_standard_field_mapping__guid-0f77b6dc-d696-4c10-a275-0b9c80d832d0"><!-- --></a>NPSP</span> populates the Campaign field on all related Opportunities. Otherwise <span id="npsp_standard_field_mapping__guid-4646fe80-5f71-41c3-9b62-64c91d00aae4"><a name="npsp_standard_field_mapping__guid-4646fe80-5f71-41c3-9b62-64c91d00aae4"><!-- --></a>NPSP</span> populates the Campaign field on only the first Opportunity record</div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">CurrencyISOCode</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">CurrencyISOCode</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>
                  <span id="npsp_standard_field_mapping__guid-30b32cc5-3d78-4edf-815e-a07e3b9860cc"><a name="npsp_standard_field_mapping__guid-30b32cc5-3d78-4edf-815e-a07e3b9860cc"><!-- --></a>NPSP</span> copies the <samp class="parmname">CurrencyISOCode</samp> value from the Recurring Donation to the <samp class="parmname">CurrencyISOCode</samp> on each Opportunity.
                </p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This applies only to organizations using Multiple Currencies. </div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">Recurring Donation Stage Name Custom Label</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">Stage</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">The default Stage for all Opportunities in a Recurring Donation is Pledged. This default can be changed by altering the Recurring Donation Stage Name Custom Label. For more information, see <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_customizing_labels.htm&amp;release=264.0.0&amp;type=5" title="A Custom Label is text that can be accessed by an app, such as Nonprofit Success Pack, for a variety of purposes. The advantage of a Custom Label is that the text can be translated into any language that Salesforce supports.">Customize Labels</a>.</td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
            <tr class="">
              <td data-label="Recurring Donation Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e105 ">GAU Allocations</td>
              <td data-label="Opportunity Field" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e110 ">GAU Allocations</td>
              <td data-label="Explanation" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e115 ">
                <p>You can add related Allocations to the Recurring Donation record itself. <span id="npsp_standard_field_mapping__guid-9a6de9ed-7d16-4add-b5c7-fa1661714108"><a name="npsp_standard_field_mapping__guid-9a6de9ed-7d16-4add-b5c7-fa1661714108"><!-- --></a>NPSP</span> then clones the Recurring Donation GAU Allocation records to each Opportunity. Allocation Amounts created as percentage based are set using the Opportunity Amount, not the Recurring Donation amount.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you update the Recurring Donation Allocations, <span id="npsp_standard_field_mapping__guid-def3f00f-2b0a-48d0-a40c-9ae2e3ccf513"><a name="npsp_standard_field_mapping__guid-def3f00f-2b0a-48d0-a40c-9ae2e3ccf513"><!-- --></a>NPSP</span> updates any open Opportunity's Allocations. Also, NPSP will replace any pre-existing Allocations from a related Campaign with the Recurring Donation Allocations</div>
                  </div>
                </div>
              </td>
              <td data-label="Open Ended/ Fixed Length" class="slds-cell-wrap" rowspan="1" colspan="1" style="vertical-align:top;" headers="d22964e120 ">Both</td>
            </tr>
          </tbody>
        </table>

## Custom Field Mapping

It's great that NPSP automatically copies key information from standard Recurring Donation fields to Opportunity fields. But what if you want to map custom fields as well? You're in luck because NPSP lets you do just that!

For more information, see [Map Recurring Donation Fields to Custom Opportunity Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_map_recurring_donation_fields_to_opp_fields.htm&release=264.0.0&type=5 "Learn how to map fields from Recurring Donation records to Opportunity records, so that NPSP copies the data to each new installment Opportunity.").