---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34bf941670fbd140c5337e1de609575b4e0a3a38e5ea52dc7f2b57b20ccd7940
title: ArticleType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-articletype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-articletype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3229eed24ed82544d8c22c0561aaee8ee3a651d65c7fc878da780c881c664393
products:
  - Salesforce Platform
---

# ArticleType

Represents the metadata associated with an article type.

All articles in Salesforce Knowledge are assigned to an _article type_. An article's type determines the type of content it contains, its appearance, and which users can access it. For example, a simple FAQ article type can have two custom fields, `Question` and `Answer`, where article managers enter data when creating or updating FAQ articles. A more complex article type can have dozens of fields organized into several sections. Using layouts and templates, administrators can structure the article type in the most effective way for its particular content. User access to article types is controlled by permissions. For each article type, an administrator can grant “Create,” “Read,” “Edit,” or “Delete” permissions to users. For example, the article manager can allow internal users to read, create, and edit FAQ article types, but let partner users only read FAQs. See “[Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&type=5)” in the Salesforce online help and [Knowledge](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_guidelines_knowledge.htm) in the _SOAP API Developer Guide_.

## Declarative Metadata File Suffix and Directory Location

An ArticleType is defined as a custom object and is stored in the `objects` folder. ArticleTypes have a suffix `__kav` (instead of `__c` for custom objects). ArticleType field names have a suffix of `__c` like other custom objects, and must be dot-qualified with the name of the article type to which they belong. This is shown in the following sample `package.xml` file:



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>articlefilemetadata</fullName>
    <apiAccessLevel>Unrestricted</apiAccessLevel>
    <types>
        <members>newarticle__kav.description__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>newarticle__kav</members>
        <name>CustomObject</name>
    </types>
</Package>
```

## Version

ArticleTypes are available in API version 19.0 and later.

## Fields

### articleTypeChannelDisplay

- **Field Type**: articleTypeChannelDisplay
- **Description**: Represents the article-type templates used to display an article in the various channels. See “[Article Type Templates](https://help.salesforce.com/s/articleView?id=service.knowledge_article_templates_create.htm&type=5)” in the Salesforce online help.

### deploymentStatus

- **Field Type**: DeploymentStatus ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: A string which represents the deployment status of a custom object or field.
- **Possible values**:

  - `InDevelopment`
  - `Deployed`

### description

- **Field Type**: string
- **Description**: A description of the article type. Maximum of 1000 characters.

### fields

- **Field Type**: [CustomField[]](../meta-types/metadata-customfield.md)
- **Description**: Represents one or more fields in the article type.

### gender

- **Field Type**: Gender
- **Description**: Indicates the gender of the noun that represents the object. This is used for languages where words need different treatment depending on their gender.

### label

- **Field Type**: string
- **Description**: Label that represents the object throughout the Salesforce user interface.

### pluralLabel

- **Field Type**: string
- **Description**: Plural version of the `label` value.

### startsWith

- **Field Type**: StartsWith ([enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Indicates whether the noun starts with a vowel, consonant, or is a special character. This is used for languages where words need different treatment depending on the first character. Valid values are listed in [StartsWith](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_field_types.htm#startsWith_ul).

## ArticleTypeChannelDisplay

Determines the article-type templates that are used to display an article in its channels. Unless otherwise noted, all fields are createable, filterable, and nillable.

### articleTypeTemplates

- **Field Type**: [ArticleTypeTemplate](#articletypetemplate)[]
- **Description**: Indicates which article-type template applies in the specified channel.

## ArticleTypeTemplate

Sets the article-type template for a specific channel. If not specified, the default article-type template applies.

### channel

- **Field Type**: string
- **Description**: Specifies the channel where the article-type template applies:

  - `AllChannels`: all the available channels.
  - `App`: the Articles tab in Salesforce Knowledge.
  - `Pkb`: the public knowledge base.
  - `Csp`: the Customer Portal.
  - `Prm`: the partner portal.

### page

- **Field Type**: string
- **Description**: Represents the name of the custom Visualforce page used as a custom article-type template. Use this field when you select template

### template

- **Field Type**: string
- **Description**: Indicates the article-type template used for the specified channel:

  - `Page`: custom Visualforce page. When specifying this value, you must also set the `page` field with the Visualforce page name.
  - `Tab`: display the sections you defined in the layout as tabs.
  - `Toc`: display the sections you defined in the layout as table of content.

## Declarative Metadata Sample Definitions

A sample article type definition follows:



```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <articleTypeChannelDisplay>
        <articleTypeTemplates>
            <channel>App</channel>
            <template>Tab</template>
        </articleTypeTemplates>
        <articleTypeTemplates>
            <channel>Prm</channel>
            <template>Tab</template>
        </articleTypeTemplates>
        <articleTypeTemplates>
            <channel>Csp</channel>
            <template>Tab</template>
        </articleTypeTemplates>
        <articleTypeTemplates>
            <channel>Pkb</channel>
            <template>Toc</template>
        </articleTypeTemplates>
    </articleTypeChannelDisplay>
    <deploymentStatus>Deployed</deploymentStatus>
    <description>Article type with custom fields</description>
    <fields>
        <fullName>description__c</fullName>
        <label>Description</label>
        <length>48</length>
        <type>Text</type>
    </fields>
    <label>newarticle</label>
    <pluralLabel>newarticles</pluralLabel>
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
