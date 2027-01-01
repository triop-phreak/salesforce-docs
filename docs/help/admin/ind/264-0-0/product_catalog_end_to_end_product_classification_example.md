---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c92dd4eebbb15ae53c3875b7ff48d29117900660f75df8a661d4bfe42bc5f38
title: Explore Product Classification with an Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_end_to_end_product_classification_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_end_to_end_product_classification_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc577a3f920e8aa1d69b46135d813c221558f46ed8fc3dcc0a930ca47713d466
description: Streamline the creation of a car product template by engineering a product classification hierarchy. Create a parent classification to automatically share attributes with child subclassifications, and curate valid options for specific models to reduce data entry errors.
products:
  - Revenue Cloud
release: "264"
---
# Explore Product Classification with an Example

Streamline the creation of a car product template by engineering a product classification hierarchy. Create a parent classification to automatically share attributes with child subclassifications, and curate valid options for specific models to reduce data entry errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230118e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230118e64 ">To create a product classification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230118e64 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

Imagine your company, Autz, sells cars. Start by creating a parent classification for all vehicles. This structured template automatically shares attributes with child subclassifications for specific types, such as Sedans and SUVs

## Define the Picklist

Create a picklist to store the available engine sizes.

1. From the Product Catalog Management app’s home page, click **Picklists Classifications**.
2. Click **New**.
3. Enter the name Engine Type and data type as Text.
4. Set the status to **Active**.
5. Save your changes.
6. Click the **Related** tab.
7. In the Attribute picklist values section, click **New**.
8. Create the first value. Enter the name as **2.5 L**, code as **2.5 L**, value as **2.5**, and set the status to **Active**.
9. Save your changes.
10. Repeat steps 7 through 9 to create values for 3.5 L and 4.0 L.
    
    Repeat the procedure to create a second picklist named Color with values Red, White, Blue, and Black.

## Create the Attributes

Now, create the attribute definitions and reference the picklists you built.

1. From the Product Catalog Management app’s home page, click **Attributes** .
2. On the Attribute Definitions list view page, click **New**.
3. Enter the label as Engine Type, data type as Picklist.
4. Select the **Engine Type** picklist that you created.
5. Select **Active**.
6. Save your changes.
7. Repeat steps 1 through 6 to create the Color attribute, linking it to the Color picklist.

## Define the Car Template

First, create a parent classification for all cars that contains a few common attributes. This classification acts as a reusable template for any vehicle you create.

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. On the Product Classifications list view page, click **New**.
3. Enter the name Cars and a unique code.
4. Set the status to **Active**.
5. Save your changes.

## Map Characteristics to the Template

Assign the attributes created earlier to the template. These attributes will automatically cascade down to any subclassification that you create later.

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. Select the **Cars** classification.
3. Go to the **Attributes** tab. In the Attributes section, click **Assign**.
4. Select **Assign individual attributes**.
5. Find the Engine Type and Color attributes and click **Assign**.
6. Save your changes.
    
    The Cars classification is equipped with both attributes, containing all available picklist values.

## Derive Specialized Models

Create specific models (subclassifications) based on the template. These models inherit the Engine Type and Color attributes automatically.

1. From the Product Catalog Management app’s home page, click **Product Classifications**.
2. Click the **Subclassification** tab, and then click **New**.
3. In the New Product Classification page, enter the name as Sedan and a unique code.
4. Set the parent product classification to Cars and the status to **Active**.
5. Save your changes.
    
    Repeat this step to create a second subclassification named SUV with the code SUV.

## Customize Attributes for Specific Models

Customize the inherited attributes to set specific defaults for each model. For the Sedan, set the standard engine size.

1. From the Product Classifications list, select the **Sedan** subclassification.
2. Go to the **Attributes** tab.
3. Next to the inherited **Engine Type** attribute, click the action menu and select **Configure**.
4. In the **Default Value** field, select **2.5 L**.
5. Save your changes.

## Curate Available Options for Each Model

Finally, ensure data accuracy by restricting which options are valid for each model. For example, a Sedan should not be available with a 4.oL engine or in Black color.

1. Restrict Engine Types for Sedans.
    1. From the Product Classifications list, select the **Sedan** subclassification.
    2. Go to the **Attributes** tab.
    3. Select **Include or Exclude Picklist Values** from the dropdown menu next to **Engine Type**.
    4. Deselect **4.0 L**.
    5. Save your changes.
2. Restrict colors for sedans.
    1. From the Product Classifications list, select the **Sedan** subclassification.
    2. Go to the **Attributes** tab.
    3. Select **Include or Exclude Picklist Values** from the dropdown menu next to **Color**.
    4. Deselect **Black**.
    5. Save your changes.
3. Configure the SUV model.
    
    Repeat the steps to configure the SUV subclassification to meet its unique requirements.
    
    1. From the Product Classifications list, select the **SUV** subclassification.
    2. Exclude **2.5 L** and **3.5 L** from the **Engine Type** attribute, leaving only 4.0 L option.
    3. Click the dropdown next to **Colors** and select **Include or Exclude Picklist Values**.
    4. Exclude **White** from the **Color** attribute.
    5. Save your changes.

You have successfully engineered a product classification hierarchy. Any product record created by using the Sedan classification automatically inherits a restriction to 2.5 L or 3.5 L engines and won’t offer Black as a color option, significantly reducing manual data entry errors. Similarly, any product record created by using the SUV classification automatically inherits a restriction to a 4.0 L engine and won’t offer White as a color option.