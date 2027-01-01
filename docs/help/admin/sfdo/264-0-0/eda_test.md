---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 706c477527c3a1727b665e51e31be8a2b05f34f17a7c719a22304b6dbc8618cc
title: Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43bae48d2a77736428fbfd475cc27427ee6bb9b8514457fd668234217b64b145
description: An instance of a student taking a test.
products:
  - Education
release: "264"
---
# Test

An instance of a student taking a test.

- **[Sample Uses for Test](https://help.salesforce.com/s/articleView?id=sfdo.eda_test.htm&release=264.0.0&type=5)**  
    Let's look at some possible uses for the Test object.
- **[Configure Test](https://help.salesforce.com/s/articleView?id=sfdo.eda_test.htm&release=264.0.0&type=5)**  
    Set up the test object to use in Education Data Architecture.
- **[Create a Test Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_test.htm&release=264.0.0&type=5)**  
    Create test records from a contact record or from the Tests object in Education Data Architecture.

## Sample Uses for Test

Let's look at some possible uses for the Test object.

- University—Relate a Test with an Application to track a prospective student's completion of required tests (for example, the GMAT for a graduate Business program).
- K-12—Identify any AP tests or standardized tests (for example, PSAT, SAT, or ACT) a student has completed.

## Configure Test

Set up the test object to use in Education Data Architecture.

### Initial Configuration Tasks

Depending on your requirements, consider adding the Tests related list to the Contact page layout. If your institution tracks different types of tests than the ones provided by default, you can also update the picklist values for the Test Type field.

Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.k12_display_cust_obj_post_rel.htm) and picklist values in [Add Custom Fields and Picklist Values](https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm).

### Add Test Definition Custom Metadata Type to Test Records

With Custom Metadata Types, you can create your own setup objects whose records are metadata rather than data. You can add a definition of a test that includes general information including the name, type, and description of the test. You can also indicate the unique credentialing identifiers for the test and the organization that issues the test.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. In the Quick Find box, search for and select **Custom Metadata Types**.
3. Next to Test Definition, click **Manage Records**.
4. Enter the relevant information and click **Save**. Or click **Save & New** to create another Test Definition.

### Keep Up with Test Updates

Consider these updates, depending on which version of

Education Data Architecture

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31942e205">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31942e208">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d31942e205 "><span id="configure_test__ph-1-118"><a name="configure_test__ph-1-118"><!-- --></a>1.118</span></td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d31942e208 ">
                  <p>For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</p>
                  <ul>
                    <li>
                      <p>Add the following fields to your page layouts, as needed.</p>
                      <ul>
                        <li>
                          <p>Credentialing Identifier</p>
                        </li>

                        <li>
                          <p>Credits Earned</p>
                        </li>

                        <li>
                          <p>Verification Status</p>
                        </li>

                        <li>
                          <p>Verification Status Date</p>
                        </li>

                      </ul>

                    </li>

                  </ul>
                </td>

              </tr>



            </tbody>
          </table>

## Create a Test Record

Create test records from a contact record or from the Tests object in Education Data Architecture.

1. If the Contact record has a Tests related list, click **New** in the related list. If not, from the App Launcher, find and select **Tests**, and click **New**.
2. Enter relevant details about this Test.
3. Click **Save**. Or, if you're creating multiple Test records, click **Save & New**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip As a next step, create Test Score records to track the results of these tests. See [Test Score](https://help.salesforce.com/s/articleview?id=sfdo.eda_test_score.htm).