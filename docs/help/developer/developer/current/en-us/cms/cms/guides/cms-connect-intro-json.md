---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17d8c4d03f9be6c4589a9fdc2bd9b4f3eacf9c25911858e34d96d62d7a9ed337
title: Reuse Content with CMS Connect JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-intro-json.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-intro-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4957dbf39b76338dc5acc773bfe8d0e2731939270249a226a08e080f67a0f018
products:
  - Salesforce CMS
---
# Reuse Content with CMS Connect JSON

If you want to reuse blogs and articles that you already published in WordPress, Drupal, or some other CMS, use CMS Connect to bring in JSON content to your Experience Builder site pages.

CMS Connect supports two types of JSON content: content item and content list. An example of a content item is a single blog post. When it displays on a page, it’s the full blog post, not just a blurb. A content list is a grouping of items, such as a series of blogs. When a content list displays on a page, you see a title and a summary for each list item with a link to the full blog.

## How to Reuse JSON Content

1.  If needed, [set up Cross-Origin Resource Sharing (CORS)](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-prerequisites.md). If your CMS resources aren’t available to your site, add your site host to the trusted hosts in the CORS header of your CMS system. All CMS connections must use unauthenticated HTTPS (HTTP over SSL).
2.  [Create a CMS connection](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-connection-json.md). When you set up the connection, you define whether the content is a content item or a content list and specify the server URL and content paths.
3.  [Add CMS Connect (JSON) components to your site pages](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-connection-json.md). Using Experience Builder, drag the component to your site page, and configure its properties. Use JSON expressions to bring in the title, author, blog content, and other items from your CMS.

## Preview Your JSON Content

It helps to preview the JSON response body so that you understand the data format of your CMS system. For example, suppose that the URL for your WordPress website is `https://capricornblog.wordpress.com`. Enter the full JSON endpoint for the CMS content in a browser, for example, `https://public-api.wordpress.com/rest/v1.1/sites/capricornblog.wordpress.com/posts`.

You use this endpoint when you define the CMS connection. The endpoint has two parts: the server URL and a JSON path. In this example, the server URL points to a WordPress site, and the JSON path is the path for a set of blogs. When you configure a CMS Connect (JSON) component, you retrieve the blog series as a content list, and each individual blog as a content item.

![Enter the endpoint to preview JSON content](https://developer.salesforce.com/docs/media/cms_json_endpoint.png)

When you enter the endpoint in a browser, you see the data format of the JSON response body. Previewing the response helps you understand how to configure the CMS Connect component on your site pages.

![The endpoint returns JSON values for component properties](https://developer.salesforce.com/docs/media/cms_json_endpoint_returns.png)

## JSON Content Item Response in Drupal Example

Let’s say you have JSON content in a Drupal CMS. Here’s what the JSON response body for an example content item looks like.

```javascript
{
	"data": {
		"type": "node--page",
		"id": "c53cf56c-f70d-456e-838b-47788742b074",
		"attributes": {
			"nid": 5,
			"uuid": "c53cf56c-f70d-456e-838b-47788742 b074",
			"vid ": 5,
			"langcode": "en",
			"title": "This is an Example.",
			"created": 1502133909,
			"changed": 1502133933,
			"body": {
				"value": "This is the body.",
				"summary ": ""
			}
		},
		"relationships": {
			"type ": {
				"data ": {
					"type": "node_type--node_type",
					"id": "5b80bc9e-dc78-4612-add8-e46b2e2ff616"
				}
			}
		}
	}
}

```

The path to the content item is structured as `{baseUrl}/jsonApi/node/blogs/{id}`. The JSON object _{baseUrl}_ is a variable containing the server URL for the content. The path to the content is `jsonApi/node/blogs/{id}`. The elements in braces ({ }) act as variables that pass values at runtime.

In this example, `@data` points to the parent node. Attribute nodes for `@data` are nested below the parent.

**note:** All JSON data sources can have only one parent node. Multiple parent nodes in the JSON structure cause an error. For more information on constructing a data source that meets these criteria, see your JSON API options in your CMS.

When you configure a CMS Connect (JSON) component, use JSON expressions to specify the connection and content that you want to retrieve.

For example, this JSON expression pulls the title of the content.

```javascript
@data/attributes/title
```

This expression retrieves the content ID.

```javascript
@data/id
```

And this JSON expression retrieves the content body, for example, the blog text.

```javascript
@data/attributes/body/value
```

JSON expressions can handle any node depth.

## JSON Content List Response in Drupal Example

Here’s an example of a JSON content list in a CMS connection that uses Drupal. The path to the content list is `{baseUrl}/jsonApi/node/page`.

```javascript
{
  "data": {
    "type": "node--page",
    "id": "c53cf56c-f70d-456e-838b-47788742b074",
    "attributes": {
      "nid": 5,
      "uuid": "c53cf56c-f70d-456e-838b-47788742b074",
      "vid": 5,
      "langcode": "en",
      "status": true,
      "title": "Test",
      "created": 1502133909,
      "changed": 1502133933,
      "promote": false,
      "sticky": false,
      "revision_timestamp": 1502133933,
      "revision_log": null,
      "revision_translation_affected": true,
      "default_langcode": true,
      "path": null,
      "body": {
        "value": "<p>Here is the header<\/p>\r\n",
        "format": "basic_html",
        "summary": ""
      }
    },
    "relationships": {
      "type": {
        "data": {
          "type": "node_type--node_type",
          "id": "5b80bc9e-dc78-4612-add8-e46b2e2ff616"
        },
        "links": {
          "self": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/relationships\/type",
          "related": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/type"
        }
      },
      "uid": {
        "data": {
          "type": "user--user",
          "id": "d5808807-9f3d-4f10-a031-c3340172b88e"
        },
        "links": {
          "self": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/relationships\/uid",
          "related": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/uid"
        }
      },
      "revision_uid": {
        "data": {
          "type": "user--user",
          "id": "d5808807-9f3d-4f10-a031-c3340172b88e"
        },
        "links": {
          "self": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/relationships\/revision_uid",
          "related": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074\/revision_uid"
        }
      }
    },
    "links": {
      "self": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074"
    }
  },
  "links": {
    "self": "https:\/\/www.sandbox7.net\/jsonapi\/node\/page\/c53cf56c-f70d-456e-838b-47788742b074"
  }
}
```

You can display JSON content from multiple sources on your site pages. Set up JSON connections in your CMS Connect workspace. Then drag components to your pages, and define JSON expressions that pull in your CMS content.

## See Also

- [CMS Connect Examples](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-examples.md)
