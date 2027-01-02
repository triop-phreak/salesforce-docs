---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 474d882db3c10d88c534ab1b9448cc6d926f977cd9b947f6462ef369af97592d
title: "Step 4: Create a Visualforce Page"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-interactive-vfp-create-vf-page.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-vf-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a46eac4392b3c4c6c7966df7a7710e8202eac94e30ab6c3ef1379ca5034218b
products:
  - Salesforce Platform
---

# Step 4: Create a Visualforce Page

Create a Visualforce page to display the channel notifications.

1.  From Setup, enter `Visualforce Pages` in the `Quick Find` box, then select **Visualforce Pages**.

2.  Click **New**.

3.  In the **Label** field, enter the name of the page StreamingAPIDemo.

4.  Replace the code in the page with the code from the StreamingApiDemo file that you downloaded.

    
    ```apex_code
    <apex:page >
    <apex:includeScript value="{!$Resource.json2_js}"/>
    <script type="text/javascript" src="{!URLFOR($Resource.cometd_zip, 'dojo/dojo.js')}" data-dojo-config="async: 1"></script>
    <apex:stylesheet value="{!$Resource.demo_css}"/>
    <script>var token = '{!$Api.Session_ID}';</script>
            <div id="demo">
                <div id="datastream"></div>
            <script type="text/javascript" src="{!$Resource.demo_js}">
    </script>
    
                <div id="input">
                    <div id="join">
                        <table>
                            <tbody>
                                <tr>
                                    <td>&nbsp;</td>
                                    <td> Enter Topic Name </td>
                                    <td>
                                        <input id="topic" type="text" />
                                    </td>
                                    <td>
                                        <button id="subscribeButton" 
                                            class="button">Subscribe</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div id="joined">
                        <table>
                            <tbody>
                                <tr>
                                    <td>
                                        <button id="leaveButton" 
                                            class="button">Unsubscribe</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
    </apex:page>
    
    ```

5.  Click **Save** to save the page.


