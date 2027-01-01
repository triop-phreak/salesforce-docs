---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d130edcbd8b76b673871705487065cadc36929afc93a544d938f0d9d2c185e5
title: CMS Connector Page Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-personalization-connector.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-personalization-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d772f64ec7368b05a332ad4b1e3deb8b4d9c0540bbe62dd46510db35508abb99
products:
  - Salesforce CMS
---
# CMS Connector Page Code

If you use CMS Connect to render personalized content in your Experience Builder site, your setup process requires the following connector JSP page code.

To get your personalized content from Adobe Experience Manager working in your site, create a JSP connector page that contains the following code. You can add to this code as needed.

The connector JSP page logic includes these sections.

- **Request parameter**. The request parameter (payload) contains the data that a site passes to the connector page. It contains:
  - `componentUrls`&mdash;an array of component path URLs for which personalization must be run
  - `asset`&mdash;a JavaScript asset specified in the `Asset Path` field in the CMS connection that is injected when the JSP page loads
  - `clientContext`&mdash;IP address, language, country, state, city, latitude, and longitude
  - `requestId`&mdash;a token returned as part of the `postMessage` to validate the authenticity of the response
  - `domain`&mdash;the domain of the site requesting personalized content
- **Personalization JSP logic**. We provide you with the basic logic. You can add logic as needed.
- **JavaScript**. In your JSP, include Salesforce-provided JavaScript that sends a `postMessage` to your site. Construct the script _src_ like this: `\<your_site_domain/_sfdc/cms-connect/aem_personalization/salesforceConnector.js>`. Any asset specified in the `Asset Path` field in the CMS connection is included in your JSP.
- **Response**. The final section constructs the response object. The JavaScript that you include in the previous section does the `postMessage`.

**note:** To ensure that the connector page code gets personalization working in your site, follow these guidelines.

- Don’t change any request parameter values.
- Don’t take out any try/catch blocks. These blocks handle the case where something goes wrong in the connector page code.
- Don’t change the structure of the response object in the `postMessage`.

```java
<!-- Salesforce connector to run AEM personalization-->
<%@include file="/libs/foundation/global.jsp"%><%
%><%@page import="
    java.io.StringWriter,
    java.net.URL,
    com.day.cq.wcm.api.WCMMode,
    com.day.cq.wcm.core.stats.PageViewStatistics,
    com.day.text.Text,
    java.util.ResourceBundle,
    com.day.cq.i18n.I18n,
    com.day.cq.personalization.TargetedContentManager,
    com.day.cq.personalization.ClientContextUtil,
    org.apache.sling.commons.json.JSONObject,
    org.apache.sling.commons.json.JSONArray,
    com.day.cq.commons.JS,
    org.apache.sling.engine.*,
    org.apache.sling.api.SlingHttpServletRequest,
    org.apache.sling.api.resource.ResourceResolver,
    java.util.*,
    com.day.cq.*" %><%

    %><cq:includeClientLib categories="personalization.kernel"/><%
    if(request.getParameter("payload") != null) {
        // For every component URL, get the Teasers object and strategy.
        JSONObject payload = new JSONObject(request.getParameter("payload"));
        JSONArray compUrls = payload.getJSONArray("componentUrls");
        String asset = payload.getString("asset");
        HashMap<String, JSONArray> teaserMap = new HashMap<>();
        HashMap<String, String> strategyMap = new HashMap<>();
        ResourceBundle resourceBundle = slingRequest.getResourceBundle(null);
        I18n i18n = new I18n(resourceBundle);
        final TargetedContentManager targetedContentManager = sling.getService(TargetedContentManager.class);
        SlingRequestProcessor requestProcessor = sling.getService(SlingRequestProcessor.class);
        ResourceResolver resolver = slingRequest.getResourceResolver();
        for(int j=0; j<compUrls.length(); j++) {

            JSONArray allTeasers = new JSONArray();
            String strategy = "";

            try {
                String requestPath = new URL(compUrls.getString(j)).getPath().replaceAll(".html", "");

                Resource resourceObject = resolver.getResource(requestPath);

                Node rootNode = resourceObject.adaptTo(Node.class);
                ValueMap prop = resourceObject.adaptTo(ValueMap.class);

                // Get the strategy path
                String strategyPath = prop.get("strategyPath", (String) null);
                if (strategyPath != null) {
                    strategy = Text.getName(strategyPath);
                    strategy = strategy.replaceAll(".js", "");
                }

                // Get the campaign path
                String campaignPath = prop.get("campaignpath", (String) null);
                String campaignClass = "";
                if (campaignPath != null) {
                    Page campaignPage = pageManager.getPage(campaignPath);
                    if (campaignPage != null) {
                        campaignClass = "campaign-" + campaignPage.getName();
                    }
                }

                JSONObject teaserInfo = targetedContentManager.getTeaserInfo(resourceResolver, campaignPath, requestPath);
                allTeasers = teaserInfo.getJSONArray("allTeasers");

                // Add selectors from the current page for the mobile case, e.g. "smart", "feature" etc.
                String selectors = slingRequest.getRequestPathInfo().getSelectorString();
                selectors = selectors != null ? "." + selectors : "";

                for (int i = 0; i < allTeasers.length(); i++) {
                    JSONObject t = (JSONObject) allTeasers.get(i);
                    t.put("url", t.get("path") + "/_jcr_content/par" + selectors + ".html");
                }

                // Use "default" child node as default teaser and add at the end of the teaser list
                JSONObject defaultTeaser = new JSONObject();
                defaultTeaser.put("path", resourceObject.getPath() + "/default");
                defaultTeaser.put("url", resourceObject.getPath()+ ".default" + selectors + ".html");
                defaultTeaser.put("name", "default");
                defaultTeaser.put("title", i18n.get("Default"));
                defaultTeaser.put("campainName", "");
                defaultTeaser.put("thumbnail", resourceObject.getPath() + ".thumb.png");
                allTeasers.put(defaultTeaser);
            } catch (Exception e) {
                // If an exception occurs for any of the component URLs, we will put default values in teaserMap and strategyMap
            }

            teaserMap.put(compUrls.getString(j), allTeasers);
            strategyMap.put(compUrls.getString(j), strategy);

        }

        String requestId = payload.getString("requestId");
        String domain = payload.getString("domain");
        JSONObject teaserJson = new JSONObject(teaserMap);
        JSONObject strategyJson = new JSONObject(strategyMap);

        %>

        <html>
            <head>
                <script type="text/javascript" src="/etc/clientlibs/granite/jquery.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/granite/utils.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/granite/jquery/granite.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/foundation/jquery.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/foundation/shared.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/granite/lodash/modern.js"></script>
                <script type="text/javascript" src="/etc/clientlibs/foundation/personalization/kernel.js"></script>
                <!--TODO: Include the script that will send a postMessage to your site. The path of the JS is <your site domain/_sfdc/cms-connect/aem_personalization/salesforceConnector.js>  -->
                <!--The below line injects a script that is passed in the request -->
                <script type="text/javascript" src="<%= asset %>"></script>
            </head>

            <body>
                <script>
                    var teaserMap = <%= teaserJson %>;
                    var strategyMap = <%= strategyJson %>;
                    var requestId = "<%= requestId %>";
                    var domain = "<%= domain %>";
                    setClientContext();
                    var resolvedTeasers = getResolvedTeasers(teaserMap, strategyMap);
                    CMS_CONNECT_PERSONALIZATION_AEM.responsePersonalization(resolvedTeasers, requestId, domain);


                    // This is a sample client-context that can be used.
                    // Salesforce provides the client-context object that can be used to build the JSON.
                    /**
                     * @typedef {object} payload.clientContext
                     * @property {String} ipAddress User's ipAddress
                     * @property {String} language User language
                     * @property {String} country User's country
                     * @property {String} state User's state
                     * @property {String} city User's city
                     * @property {String} latitude User's latitude
                     * @property {String} longitude User's longitude
                     */
                    function setClientContext() {
                        var payload = <%= payload %>;
                        var clientContext = payload.clientContext;
                        // Set client-context
                        var clientContextJson = {};
                        clientContextJson.surferinfo = {
                                'IP': clientContext.ipAddress
                        };
                        clientContextJson.profile = {
                                'language': clientContext.language,
                                'country': clientContext.country,
                                'state': clientContext.state,
                                'city': clientContext.city
                        };
                        clientContextJson.geolocation = {
                                'latitude': clientContext.latitude,
                                'longitude': clientContext.longitude
                        };
                        CQ_Analytics.ClientContextMgr.clientcontext = clientContextJson;
                    }

                    /**
                     * Runs personalization logic for all the component URLs requested
                     * @param {teaserMap} Map of componentUrl as key and teasers object for the component
                     * @param {strategyMap} Map of componentUrl as key and strategy for the component
                     */
                    function getResolvedTeasers(teaserMap, strategyMap) {
                        var resolvedTeasers = {};
                        for (var key in teaserMap) {
                            try {
                                if (teaserMap.hasOwnProperty(key)) {
                                    var resolvedTeaser = CQ_Analytics.Engine.resolveTeaser(teaserMap[key], strategyMap[key], null);
                                    resolvedTeasers[key] = resolvedTeaser.url.substring(1);
                                }
                            } catch (err) {
                                // If any error occurs in calculating resolved teaser for a component url, we save it as error
                                resolvedTeasers[key] = "error";
                            }
                        }

                        return resolvedTeasers;
                    }
                </script>
            </body>
        </html>
        <%
    }
    %>
```
