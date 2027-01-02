---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6eb958a7a2d0aa0c584012e9a5fba3420fca1cbc308a02ea57e770d3b8b1ddd
title: community create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/community/cli_reference_community_create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_community_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80d67adf84aa9a4c320c4a87afe6b349d23daa3f933e98c38a9863e6261f1e20
products:
  - Salesforce Platform
---


# community create

Create an Experience Cloud site using a template.

## Description for community create

Run the "community list template" command to see the templates available in your org. See 'Which Experience Cloud Template Should I Use?' in Salesforce Help for more information about the different template types available. (https://help.salesforce.com/s/articleView?id=sf.siteforce_commtemp_intro.htm&type=5)

When you create a site with the Build Your Own (LWR) template, you must also specify the AuthenticationType value using the format templateParams.AuthenticationType=value, where value is AUTHENTICATED or AUTHENTICATED_WITH_PUBLIC_ACCESS_ENABLED. Name and values are case-sensitive. See 'DigitalExperienceBundle' in the Metadata API Developer Guide for more information. (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_digitalexperiencebundle.htm)

The site creation process is an async job that generates a jobId. To check the site creation status, query the BackgroundOperation object and enter the jobId as the Id. See ‘BackgroundOperation’ in the Object Reference for the Salesforce Platform for more information. (https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_backgroundoperation.htm)

If the job doesn’t complete within 10 minutes, it times out. You receive an error message and must restart the site creation process. Completed jobs expire after 24 hours and are removed from the database.

When you run this command, it creates the site in preview status, which means that the site isn't yet live. After you finish building your site, you can make it live.

If you have an Experience Builder site, publish the site using the "community publish" command to make it live.

If you have a Salesforce Tabs + Visualforce site, to activate the site and make it live, update the status field of the Network type in Metadata API. (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_network.htm) Alternatively, in Experience Workspaces, go to Administration | Settings, and click Activate.

For Experience Builder sites, activating the site sends a welcome email to site members.

## Aliases for community create

`force:community:create`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--description` | `-d` | **Type:** Value<br><br>Description of the site.<br><br>The description displays in Digital Experiences - All Sites in Setup and helps with site identification. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Name of the site to create. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--template-name` | `-t` | **Type:** Value<br>**Required**<br><br>Template to use to create a site.<br><br>An example of a template is Customer Service. Run the "community template list" command to see which templates are available in your org. |
| `--url-path-prefix` | `-p` | **Type:** Value<br><br>URL to append to the domain created when Digital Experiences was enabled for this org.<br><br>For example, if your domain name is https://MyDomainName.my.site.com and you create a customer site, enter 'customers' to create the unique URL https://MyDomainName.my.site.com/customers. |

## Examples for community create

Create an Experience Cloud site using template 'Customer Service' and URL path prefix 'customers':

```shell
sf community create --name 'My Customer Site' --template-name 'Customer Service' --url-path-prefix customers --description 'My customer site'
```

Create a site using 'Partner Central' template:

```shell
sf community create --name partnercentral --template-name 'Partner Central' --url-path-prefix partners
```

Create a site using the 'Build Your Own (LWR)' template with authentication type of UNAUTHENTICATED:

```shell
sf community create --name lwrsite --template-name 'Build Your Own (LWR)' --url-path-prefix lwrsite templateParams.AuthenticationType=UNAUTHENTICATED
```

