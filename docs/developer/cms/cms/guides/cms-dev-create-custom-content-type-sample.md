---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfa832967e6d54e29da89ab163140138d6fb0d45c40556bd7bfee17e4173ec42
title: Create Custom Content Type Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-create-custom-content-type-sample.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-create-custom-content-type-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d73c3015a4a3ccb49fa8739e23e6a54b9a5760ee917b2c0364a1c355f2f3234
products:
  - Salesforce CMS
---
# Create Custom Content Type Sample

This sample custom content type creates a blog that includes dedicated fields for marketing and presentation information.

**note:** This sample is for use with Metadata API or Tooling API. To create custom content types with a graphical user interface, use the [CMS Content Type Manager](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G5spmUAB) app from AppExchange.

## Fields in Sample Blog

This custom content type includes these fields with their respective attributes and values.

### Blog Title

Data type: Text. The display name for the content type.

Attributes:

- Placeholder text—`Enter an SEO friendly title`
- Help text—`Title to be shown in the blog post`
- Required—`true`

### Primary Image

Data type: Image

Attributes:

- Help text—`Main image that’s shown at the top of the blog post`

### Main Content

Data type: Rich text

Attributes:

- Help text—`Blog’s main body`
- Required—`true`

### Excerpt

Data type: Text

### Category

Data type: Text

Attributes:

- Help text—`Shown as tag text when a preview is rendered`
- Required—`true`

### Author Name

Data type: Text

### Date to Show

Data type: Text

Attributes:

- Placeholder text—`Enter human readable date`
- Required—`false`

### Footer Content

Data type: Rich text

Attributes:

- Help text—`Blog’s footer`
- Required—`true`

## Content Creation Form

The content creation page for this sample custom content type looks like this after you add it to CMS.

![The form for content creation with the custom Blog type](https://developer.salesforce.com/docs/media/custom_content_form.png)

## Definition File for Blog Type in XML

You can add this sample `ManagedContentType` XML component to CMS with Metadata API.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ManagedContentType xmlns="http://soap.sforce.com/2006/04/metadata">
   <description>Engineering blogs published on salesforce.com/devblog</description>
   <developerName>engBlog</developerName>
   <managedContentNodeTypes>
       <helpText>Title to be shown in the blog post</helpText>
       <isLocalizable>true</isLocalizable>
       <isRequired>true</isRequired>
       <nodeLabel>Blog Title</nodeLabel>
       <nodeName>title</nodeName>
       <nodeType>NAMEFIELD</nodeType>
       <placeholderText>Enter an SEO friendly title</placeholderText>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <helpText>Main image that's shown at the top of the blog post</helpText>
       <isLocalizable>false</isLocalizable>
       <isRequired>false</isRequired>
       <nodeLabel>Primary Image</nodeLabel>
       <nodeName>primaryImage</nodeName>
       <nodeType>IMG</nodeType>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <helpText>Blog's main body</helpText>
       <isLocalizable>true</isLocalizable>
       <isRequired>true</isRequired>
       <nodeLabel>Main Content</nodeLabel>
       <nodeName>body</nodeName>
       <nodeType>RTE</nodeType>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <isLocalizable>true</isLocalizable>
       <isRequired>false</isRequired>
       <nodeLabel>Excerpt</nodeLabel>
       <nodeName>excerpt</nodeName>
       <nodeType>MTEXT</nodeType>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <helpText>Shown as a tag text when a preview is rendered</helpText>
       <isLocalizable>true</isLocalizable>
       <isRequired>true</isRequired>
       <nodeLabel>Category</nodeLabel>
       <nodeName>category</nodeName>
       <nodeType>TEXT</nodeType>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <isLocalizable>true</isLocalizable>
       <isRequired>false</isRequired>
       <nodeLabel>Author Name</nodeLabel>
       <nodeName>authorName</nodeName>
       <nodeType>TEXT</nodeType>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <isLocalizable>true</isLocalizable>
       <isRequired>false</isRequired>
       <nodeLabel>Date to Show</nodeLabel>
       <nodeName>date</nodeName>
       <nodeType>TEXT</nodeType>
       <placeholderText>Enter human readable date</placeholderText>
   </managedContentNodeTypes>
   <managedContentNodeTypes>
       <helpText>Blog's footer</helpText>
       <isLocalizable>true</isLocalizable>
       <isRequired>true</isRequired>
       <nodeLabel>Footer content</nodeLabel>
       <nodeName>footer</nodeName>
       <nodeType>RTE</nodeType>
   </managedContentNodeTypes>
   <masterLabel>Blog</masterLabel>
</ManagedContentType>

```

## Definition File for Blog Type in JSON

You can add this sample `ManagedContentType` JSON object to CMS with Tooling API.

```javascript
{
  "Metadata" : {
    "description" : "Engineering blogs published on salesforce.com/devblog",
    "developerName" : "EngBlog",
    "managedContentNodeTypes" : [ {
      "helpText" : "Title to be shown in the blog post",
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Blog Title",
      "nodeName" : "title",
      "nodeType" : "NAMEFIELD",
      "placeholderText" : "Enter an SEO friendly title"
    }, {
      "helpText" : "Main image that's shown at the top of the blog post",
      "isLocalizable" : false,
      "isRequired" : false,
      "nodeLabel" : "Primary Image",
      "nodeName" : "primaryImage",
      "nodeType" : "IMG"
    }, {
      "helpText" : "Blog's main body",
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Main Content",
      "nodeName" : "body",
      "nodeType" : "RTE"
    }, {
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Excerpt",
      "nodeName" : "excerpt",
      "nodeType" : "MTEXT"
    }, {
      "helpText" : "Shown as a tag text when a preview is rendered",
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Category",
      "nodeName" : "category",
      "nodeType" : "TEXT"
      }, {
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Author Name",
      "nodeName" : "authorName",
      "nodeType" : "TEXT"
    }, {
      "isLocalizable" : true,
      "isRequired" : false,
      "nodeLabel" : "Date to Show",
      "nodeName" : "date",
      "nodeType" : "TEXT",
      "placeholderText" : "Enter human readable date"
    },{
      "isLocalizable" : true,
      "isRequired" : true,
      "nodeLabel" : "Footer content",
      "nodeName" : "footer",
      "nodeType" : "RTE",
      "helpText" : "Blog's footer"
    } ],
    "masterLabel" : "Blog"
  },
  "FullName" : "Blog"
}

```
