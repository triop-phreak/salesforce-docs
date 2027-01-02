---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b6494cee51b6ef68c69bdea97577645ce325728f077b87a5a04320390c06ef0
title: Interest Tagging Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/interest-tagging-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/interest-tagging-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fe5434fd0b7343ecc2fd1871c06d9f37abbf619d9e3101f43464d2bbd7a503b
products:
  - Industry Solutions
---

# Interest Tagging Business APIs

Use the Interest Tagging Business APIs to give users a seamless API experience for Interest Tags.

| Required Editions                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                  |
| Available in: Interest Tagging is available with Enterprise, Unlimited, and Performance Editions with the Financial Services Cloud. |

**note:** Interest Tag API is only for use with Interest Tags, not with Topics Tags or Communities Tags.

Here are some examples on how the Salesforce UI interacts with the Interest Tags resources:

![A representation of create Interest Tags on the Lightning Component screen.](https://developer.salesforce.com/media/industries-common-dev/interest_tags_UI_1.png)

![A representation of modify and delete Interest Tags on the Lightning Component screen.](https://developer.salesforce.com/media/industries-common-dev/interest_tags_UI_2.png)

![A representation of Interest Tags by tag category.](https://developer.salesforce.com/media/industries-common-dev/interest_tags_UI_3.png)

![A representation of the Interest Tags assigned to a Salesforce object record.](https://developer.salesforce.com/media/industries-common-dev/interest_tags_UI_4.png)

Following are the available Interest Tags resources as numbered in the Salesforce UI:

| Label Number in the UI | Resource                                                                                                                               | Description                                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 1                      | [`/connect/interest-tags/tags`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-delete-get-create-tags.md)                                | Create an Interest Tag.                                                                                     |
| 2                      | [`/connect/interest-tags/tags/${tagId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-update-tags.md)                                  | Update an Interest Tag.                                                                                     |
| 3                      | [`/connect/interest-tags/tags?tagId=tagId1`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-delete-get-create-tags.md)                   | Delete Interest Tags by tag IDs.                                                                            |
| 4                      | [`/connect/interest-tags/categories`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-get-tag-categories.md)                              | Retrieve a list of categories assigned to an Interest Tag.                                                  |
| 5                      | [`/connect/interest-tags/assignments/tag/${tagId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-get-record-assignments-for-tag.md)    | Retrieve a list of assignments by an Interest Tag ID.                                                       |
| 6                      | [`/connect/interest-tags/tags?categoryId={categoryId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-delete-get-create-tags.md)        | Retrieve a list of Interest Tags by a tag category ID.                                                      |
| 7                      | [`/connect/interest-tags/assignments/entity/${recordId}`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-get-tags-assigned-to-entity.md) | Retrieve a list of interest tags grouped by tag categories that are assigned to a Salesforce object record. |
| 8                      | [`/connect/interest-tags/assignments`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/interest-tagging/connect-resources-post-record-assignments-for-tag.md)                | Create assignments for Interest Tags and the Salesforce object record.                                      |

- **[REST Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/interest-tagging-apis-rest-references.md)**

  You can access Interest Tags APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.
