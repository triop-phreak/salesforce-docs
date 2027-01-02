---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80310844123ff2a1bc04d99f6336e013e3e6b43269424b401b4ab3cedc591259
title: Embed Metrics into Webpages (Retired)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/embed_metrics.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/embed_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66059118a62f74840c50aa3de5364e3b7e84a8a8d316b4f1ca83b2d8f521bf44
description: Embed legacy metrics into webpages. This retired feature was replaced by Tableau Pulse.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Embed Metrics into Webpages (Retired)

**Retirement of the legacy metrics feature**

Tableau's legacy metrics feature was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. In October 2023, Tableau retired the ability to embed legacy metrics in Tableau Cloud and in Tableau Server version 2023.3. With Tableau Pulse, we've developed an improved experience to track metrics and ask questions of your data. For more information, see [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm) to learn about the new experience and [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-us/metrics_create.htm) for the retired feature.

You can embed metrics to display them alongside other web content, in the context where they are most relevant to your viewers. When you load an embedded metric, you get the freshest data available, because you're connecting directly to your data on Tableau Server or Tableau Cloud.

To embed metrics into a webpage, copy the HTML embed code provided on Tableau Server or Tableau Cloud or use the JavaScript example shown below. You can embed multiple metrics on a single page, as long as the metrics come from the same Tableau site.

Embedded metrics work with the same web browsers that are supported by Tableau Cloud and Tableau Server. For a list of supported browsers, see the [Technical Specifications](https://www.tableau.com/products/techspecs). Though embedding is supported by Safari, viewers must turn off “Prevent cross-site tracking” to see embedded content.

The embed code and parameters for embedded metrics differ from those used for embedded views. For information about embedded views, see [Embed Views into Webpages](https://help.tableau.com/current/pro/desktop/en-us/embed.htm).

**Note:** Your Tableau administrator can limit the sites where embedding is allowed or disable embedding entirely. If your embedded metric doesn't load, check with your administrator to make sure that the site where you have embedded it is on the embedding allow list. For more information, see [Tableau Site Settings for Embedding](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_site.html).

## Copy the embed code

The fastest way to embed a metric is by copying the embed code provided by Tableau.

1. On Tableau Cloud or Tableau Server, navigate to the details page for the metric that you want to embed.
2. Click the Share Metric button.
3. Click Copy Embed Code.  
    ![Copy embed code button in share dialog](/tableau/current/en-us/pro/desktop/en-us/Img/share_embed_code_metrics.png)
4. Paste the embed code into the webpage where you want to embed the metric.

## Write your own embed code

When you copy the embed code from Tableau Server or Tableau Cloud, you are copying the HTML embed code, without any optional parameters. If you want more control over the embedded metric, you can either customize the HTML or use the JavaScript example to write your own script.

### HTML example

```
<tableau-metric
	src='https://mycompany/#/metrics/1'
	link-target='https://example.com'>
</tableau-metric>
<script type='module' src='https://mycompany/javascripts/api/tableau.metric.1.latest.min.js'></script>
```

### JavaScript example

```
<div id='metricDiv'/>
<script type='module'>
	import { TableauMetric } from 'https://mycompany/javascripts/api/tableau.metric.1.latest.min.js';
				
	let metric = new TableauMetric();

	metric.src = 'https://mycompany/#/metrics/1';
	metric.linkTarget = 'https://example.com';document.getElementById('metricDiv').appendChild(metric);
</script>
```

## Parameters for embed code

The parameters for the embed code can be used to customize both the HTML and JavaScript embedding options.

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>Parameter</th>
                            <th>Values</th>
                            <th>Description</th>
                            <th>Example</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>src<br>(required)
					</td>
                            <td>string</td>
                            <td>The URL of the metric on Tableau Server or Tableau Cloud.</td>
                            <td><code>https://mycompany/#/metrics/1</code>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>link-target (HTML)</p>
                                <p>linkTarget (JavaScript)<br></p>
                                <p>(optional)
					</p>
                            </td>
                            <td>string</td>
                            <td>The URL that viewers will be directed to if they click on the metric. If no target is specified, the embedded metric will link to the source URL.</td>
                            <td><code>http://example.com</code>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Authentication for embedded metrics

Embedded metrics follow the same licensing and permission restrictions used on Tableau Server and Tableau Cloud. To see an embedded metric, the viewer must sign in to an account on the Tableau site that the metric is embedded from. Unlike embedded views, embedded metrics don't allow for the use of a Guest account to display metrics to viewers who are not signed in.

Viewers who haven’t signed in to Tableau Server or Tableau Cloud in another tab will be prompted to sign in from the embedded metric itself. To successfully sign in from an embedded metric, the viewer’s browser must be must be configured to allow third-party cookies.

Embedded metrics support all authentication methods for Tableau Server and Tableau Cloud, with the exception of trusted authentication. For metrics embedded from Tableau Server, the server must use HTTPS to secure communication.

To enable a single sign-on experience for embedded metrics, your Tableau administrator must configure a trust relationship between Tableau Server and an external authorization server (Tableau Server only) or a Tableau connected app and a webpage. For more information, see [Register EAS to Enable SSO for Embedded Content](https://help.tableau.com/current/server-linux/en-us/connected_apps_eas.htm) in the Tableau Server help or [Configure Tableau Connected Apps to Enable SSO for Embedded Content](https://help.tableau.com/current/online/en-us/connected_apps.htm) in the Tableau Cloud help.

## How metric URLs are structured

To embed a metric, you specify the metric URL and the URL of the JavaScript used to render the metric. Metric URLs follow slightly different patterns on Tableau Cloud, Tableau Server environments with a single site, and multi-site Tableau Server environments. If you aren’t sure how to format the URL, copy the embed code, as it includes both the metric URL and the JavaScript URL.

Metrics must be hosted on Tableau Server or Tableau Cloud. You can’t embed a metric from a local file.

### Metric URL structure

- Tableau Cloud site: `https://<pod>.online.tableau.com/#/site/<sitename>/metrics/<metric>`
- Tableau Server single site (or the Default site): `https://<servername>/#/metrics/<metric>`
- Tableau Server multi-site: `https://<servername>/#/site/<sitename>/metrics/<metric>`

### JavaScript URL structure

The metric URL changes based on the site you are embedding from, but the URL for the JavaScript that renders the metric doesn’t change, because it doesn’t include the site.

- Tableau Cloud site: `https://<pod>.online.tableau.com/javascripts/api/tableau.metric.1.latest.min.js`
- Tableau Server: `https://<servername>/javascripts/api/tableau.metric.1.latest.min.js`