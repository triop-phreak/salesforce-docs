---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51bdd8bc067cd719b9e0e3e9d2ca1f6c59a42e89ad8f24efcaf7a63b79fe404b
title: DataCategoryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datacategorygroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datacategorygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b97bcd8909046cd4240c93f3519fbe51f69dc4beb9d096f520bb9c76e97bec22
products:
  - Salesforce Platform
---

# DataCategoryGroup

Represents a data category group.

**warning:** Using Metadata API to deploy category changes from one organization to another permanently removes categories and record categorizations that are not specified in your XML file. Salesforce recommends that you manually create data categories and record associations in an organization from Setup by entering `Data Categories` in the `Quick Find` box, then selecting **Data Categories** rather than deploying changes from a sandbox to a production organization. For more information, see Usage.

Data category groups are provided to:

- Classify and filter data.
- Share data among users.

Every data category group contains items or data categories that can be organized hierarchically.

The example below shows the `Geography` data category group and its data categories.

```
Geography
 Worldwide
 North America
 United States of America
 Canada
 Mexico
 Europe
 Asia
```

**note:** See "Work with Data Categories" in the Salesforce online help for more information on data category groups, data categories, parent and sub categories.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.datacategorygroup`. There is one file for each data category group stored in the `datacategorygroups` folder in the corresponding package directory.

## Version

Data category groups are available in API version 18.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. The status of the category group. Indicates whether this category group is active, (`true`), or not active (`false`).

### dataCategory

- **Type:** [DataCategory](#datacategory-type)
- **Required:** Yes
- **Description:** Required. The top-level category within the data category group.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the data category group.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The unique name of the data category group. When creating a data category group, the `fullName` field and the file name (without its suffix) must match.The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the Metadata component.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that represents the object in Salesforce.

### objectUsage

- **Type:** [ObjectUsage](#objectusage-type)
- **Required:** No
- **Description:** The objects that are associated with the data category group.

## DataCategory Type

Represents an item (or data category) in the data category group. A data category can recursively contain a list of other data categories.

### Fields

#### dataCategory

- **Type:** [DataCategory[]](#datacategory-type)
- **Required:** No
- **Description:** A recursive list of sub data categories. For example, a list of countries within a continent. You can create up to 100 categories in a data category group and have up to 5 levels in a data category group hierarchy.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the data category throughout the Salesforce user interface.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the data category used as a unique identifier for API access. The name can only contain characters, letters, and the underscore (_) character, must start with a letter, and cannot end with an underscore or contain two consecutive underscore characters.

**important:** The value for this field is defined once and cannot be changed later.

**warning:** If you deploy a category group that already exists in an organization, any category that is not defined in the XML file is permanently removed from your organization. For more information see Usage.

## ObjectUsage Type

Represents the objects that can be associated with the data category group. This association allows the object to be classified and filtered using the data categories.

### Fields

#### object

- **Type:** string (enumeration of type string)[]
- **Required:** No
- **Description:** A list of the object names that can be associated with the data category group.

If you deploy a category group that already exists in an organization, any object association that is not defined in the XML file is permanently removed from your organization. Ensure that your XML file specifies all the records associated with your category group in the organization. For more information see Usage.
- **Possible values:**
  - **KnowledgeArticleVersion** — to associate articles. See "Modify Default Category Group Assignments for Articles" in the Salesforce online help for more information on data category groups association to articles.
  - **Question** — to associate questions. You can associate the `Question` object with at most one category group.

## Declarative Metadata Sample Definition

This sample is the definition of the `Geography` data category group and its data categories:

```
<?xml version="1.0" encoding="UTF-8"?>
<DataCategoryGroup xmlns="http://soap.sforce.com/2006/04/metadata">
   <label>Geography</label>
   <description>Geography structure of service center locations</description>
   <fullName>geo</fullName>

   <dataCategory> <name>WW</name> <label>Worldwide</label>
      <dataCategory> <name>AMER</name> <label>North America</label>
         <dataCategory>
             <name>USA</name>
             <label>United States of America</label>
         </dataCategory> 
         <dataCategory>
             <name>CAN</name>
             <label>Canada</label>
         </dataCategory>
         <dataCategory>
             <name>MEX</name>
             <label>Mexico</label>
         </dataCategory>
      </dataCategory> 
      <dataCategory> <name>EMEA</name> <label>Europe, Middle East, Africa</label> 
         <dataCategory>
             <name>FR</name>
             <label>France</label>
         </dataCategory> 
         <dataCategory>
             <name>SP</name>
             <label>Spain</label>
        </dataCategory>
         <dataCategory>
            <name>UK</name>
            <label>United-Kingdom</label>
         </dataCategory>
      </dataCategory>
      <dataCategory>
          <name>APAC</name>
          <label>Asia</label>
      </dataCategory>
   </dataCategory>

   <objectUsage>
      <object>KnowledgeArticleVersion </object>
   <objectUsage>
</DataCategoryGroup>
```

## Usage

When you deploy a category group XML file, Metadata API checks whether the category group exists in the target organization. If the category group does not exist, it is created. If the category group already exists, then Metadata API:

- Adds any new category or object defined in the XML file.
- Deletes any category that is not defined in the XML file. Records associated with the deleted categories are re-associated with the parent category.
- Deletes any object association that is not defined in the XML file.
- Moves any category if its hierarchical position differs from the position specified in the XML file.
 > **Note:** When a category moves to a new parent category, users that have no visibility on the new parent category lose their visibility to the repositioned category.

**note:** For more information about category deletion, category repositioning and its impact on record categorization and visibility see "Delete a Data Category" and "Modify and Arrange Data Categories" in the Salesforce online help.

Using Metadata API to deploy category changes from one organization to another permanently removes categories and record categorizations that are not specified in your XML file. Salesforce recommends that you manually create data categories and record associations in an organization from Setup by entering `Data Categories` in the `Quick Find` box, then selecting **Data Categories** rather than deploying changes from a sandbox to a production organization.

The following example illustrates what happens if you deploy an XML representation of a `Geography` data category group hierarchy to an organization that already has this data category group defined. Note that the organization contains a `US` category, while the XML file includes a `USA` category in the same hierarchical position. The Metadata API deployment process deletes the `US` category from the organization and moves associations for any records from `US` to the parent `AMER` category. It also adds the `USA` category under `AMER`. Note that all records that were previously categorized with `US` are now associated with the `AMER` category.

The Geography category group with the category US in the organization and the category USA in the XML file

The next example illustrates what can happen when you delete or move a category in a data category group and deploy its XML representation from a sandbox to a production organization that already has this data category group defined. Hierarchy 1 shows the initial data category group in the sandbox organization. In hierarchy 2, we add an `EU` category under `EMEA` and move `FR`, `SP` and `UK` below `EU`. In hierarchy 3, we delete `FR` and associate its records with its new parent, `EU`. Finally, we deploy the changes from the sandbox to the production organization.

Moving and deleting "FR" in the Geography category group

Metadata API has no concept of the order of the changes made to the sandbox organization. It just deploys the changes from one organization to another. During the deployment, it first notices the deletion of the `FR` category and removes it from the production organization. Consequently, it moves associations for any records from `FR` to its parent on the production organization, `EMEA`. Metadata API then adds the `EU` category and moves `SP` and `UK` below it. Although the category group hierarchy looks the same in both organizations, record categorization in production is different from the sandbox organization. The records that were originally associated with `FR` in hierarchy 1 are associated with `EU` in the sandbox organization, but are associated with `EMEA` in the production organization.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

