---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c86c73e418077bbbe6d8f1597987948a3ccb730f98c564acb2fa0d84b4f7a9
title: Test an Einstein Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68969839ecb25e7e85c46115032226e9aa98800f1f5b84718695e21b69013be3
description: After creating and training an Einstein recipe, make sure to test it before you publish it. Using test groups can simulate the recommendations that Personalization presents to a group of customers. Testing your recipe with groups that have varying behaviors and affinities helps ensure optimal customer experiences.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Test an Einstein Recipe

After creating and training an Einstein recipe, make sure to test it before you publish it. Using test groups can simulate the recommendations that Personalization presents to a group of customers. Testing your recipe with groups that have varying behaviors and affinities helps ensure optimal customer experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94987e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e38 ">To test an Einstein Recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e38 ">A role with Recipes Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

Using the recipe simulator, you can test your Einstein Recipe with Personalization’s sample test group or create your own.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important The recipe simulator provides guidance and displays items that Personalization potentially recommends to customer groups. The simulator doesn’t reflect the actual recommendations in Personalization production. Simulated recommendations aren’t updated in real time.

1. In the **Machine Learning** section of the main navigation, click **Einstein Recipes**.
2. Find your recipe and click **Edit**.
3. To test your recipe with Personalization’s sample test group, click **Simulate** next to **Sample Test Group**. The simulator opens in a new browser tab and displays the recipe’s recommendations for each test group customer in the **Simulation** section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The information in this section updates automatically when you make a change, resimulate the test, reload the page, or select a test group with at least one user.
4. To view the unified customer profile for a customer, click a customer ID.
5. To view a scrollable list of a customer's purchase history, click the amount beside a customer ID.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can’t click purchases with a value of 0.
6. To view the current contents of a customer's shopping cart, click the shopping cart icon.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note This icon doesn’t appear when the customer's cart is empty.
    
    Audience attributes appear below each customer ID: For Random users, attributes match the filters you set in the audience filtering section; for Specific users, attributes reflect the customer's current behavior. Item affinities appear for each customer. Green represents purchase data and blue represents visit data.
7. To replace a random user, click the dice icon.
8. Click a recommended item image to open a popup with additional options. For example, to view a recommended item on your website, click the open page icon, to open a recommended item for editing in your Personalization catalog, click the catalog icon.
9. Click the **Sample Test Group** name at the top and enter a name for this test scenario.
10. To modify the test group, expand the **Add Users to Test Group** section and use the search field and audience filters. Personalization displays four additional customers and a random user that meet the recipe’s criteria. To add any of these customers to the test group, click its plus sign.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Test groups can contain a maximum of 20 customers.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:83.33333333333334%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94987e191">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94987e194">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e191 ">Search by name, email, or ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e194 ">To find a specific customer to add to the test group, enter a
                  name, email, or user ID in the search field. Select the desired
                  customer from the list and click the plus sign to add them to the
                  group.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e191 ">Search users by audience filtering</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e194 ">
                  <p>Select one or more of the audience options to find and add
                    customers who match that criteria. The four additional customers that
                    display change as you make selections.</p>
                  <p>The options that appear
                    depend on whether your site has revenue tracking enabled.</p>
                  <p style="margin-bottom:0;">To
                    clear a row, select an option and click to the left of the
                    row.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e191 ">Select segments</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e194 ">To add segment filters, select one or more segments of
                  customers.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e191 ">Clear all filters and conduct new search</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e194 ">Click <strong class="uicontrol">Clear filters and search for another user by
                    audience</strong> to clear all selected filters so you can
                  conduct a new search, then save after modifying the test
                  group.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e191 ">Test the recipe</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94987e194 ">Click <strong class="uicontrol">Resimulate</strong> to test the recipe with
                  the modified test group.</td>

              </tr>
            </tbody>
          </table>
11. To test other recipes, click the **Recipe** dropdown in the **Test Configuration** section, select the desired recipe, and click **Resimulate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you have an unpublished version of a recipe, you can select it or the live version.
12. To test other anchor items, click the current anchor item, begin typing an item name, select the desired item from the list, and click **Resimulate**.
13. To view an item on your website, click the open page icon.
14. To open an item for editing in your Personalization catalog, click the catalog icon.
15. To view the statistics for a product in Personalization, click the detail icon to open the Product Detail page.
16. When you’re done testing, click **Save** and then **Close**.
17. To finalize your recipe and make it available to use in campaigns, click **Publish**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note After you publish a recipe, any edits you make don’t take effect until you publish it again.
18. To create your own test group, click **Create Test Group** and use the parameters described previously.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can have up to 15 test groups, including the sample test group.

#### See Also

- [_Video_: How to Test an Einstein Recipe in Recipe Simulation](https://youtu.be/QUCCbvLvv6s)