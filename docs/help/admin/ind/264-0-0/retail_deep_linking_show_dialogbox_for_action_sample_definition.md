---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3173abfa5b1b67fdf45108feea1f44c0029b4b915dde461a84965786d1c27432
title: Sample Definition to Shows Success or Failure Message for an Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_deep_linking_show_dialogbox_for_action_sample_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_deep_linking_show_dialogbox_for_action_sample_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 243441be9c4c7ee32a335fe83e3e625341a6737bb7696b0c575ec3bb67f35fe0
description: Define a function, in this case, to handle incoming mobile links in the Consumer Goods mobile app and show the appropriate message to the user. The showMessageBox function shows a message to the user based on the success or failure of an action.
products:
  - Consumer Goods
release: "264"
---
# Sample Definition to Shows Success or Failure Message for an Action

Define a function, in this case, to handle incoming mobile links in the Consumer Goods mobile app and show the appropriate message to the user. The showMessageBox function shows a message to the user based on the success or failure of an action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Visual Studio Code based Modeler, define an action named `ShowMessageBox` at src/FWDashboard/PR/FWDashboard\_FWUserWelcome/FWDashboard\_FWUserWelcomeProcess.processflow.xml.
    
    The `ShowMessageBox` action calls the `ProcessContext::CardController.showMessageBox` method with parameters `success` and `data` from the event, and transitions to the `ShowFWUserWelcomeUI` action. It also specifies that the `linkLaunchEvent` external event triggers the `ShowMessageBox` action.
    
    ```
    <Action name="ShowMessageBox" actionType="LOGIC" call="ProcessContext::CardController.showMessageBox">
            <Parameters>
              <Input name="success" value="event.success" />
              <Input name="data" value="event.data" />
            </Parameters>
            <TransitionTo action="ShowFWUserWelcomeUI" />
          </Action>
        </Actions>
      </Body>
      <ExternalEvents>
        <Event name="linkLaunchEvent" action="ShowMessageBox" />
      </ExternalEvents>
    </Process>
    ```
2. Save your changes.
3. Define the logic for the `ShowMessageBox` function in the `src/Utilities/BO/BoCockpitHelper/Mv2/BoCockpitHelper.ShowMessageBox.bl.js` contract.
    
    In this example, the `showMessageBox` function is defined to show a message to the user corresponding to the success or failure of an action. When the user action is successful, the message shows the requested data. If the action fails, the function returns an error message. The function returns the promise when the user completes the action on the message box.
    
    ```
    function showMessageBox(success, data){
        var me = this;
        /////////////////////////////////////////////////////////////////////////
        //     Add your customizing javaScript code below.                     //                              
        /////////////////////////////////////////////////////////////////////////
          var promise=when.resolve();
        var buttonValues = {};
        let message = "";
        buttonValues[Localization.resolve("OK")] = "ok";
        if(success){
            message = `payload: ${JSON.stringify(data)}`
        }
        else{
            message = `error: ${JSON.stringify(data)}`
        }
        promise = MessageBox.displayMessage(Localization.resolve("LinkLaunchEvent_Title"), message, buttonValues);
    /*
         //////////////////////////////////////////////////////////////////////////                                                                                          
         //       Add your customizing javaScript code above.                    // 
         //////////////////////////////////////////////////////////////////////////
        */
        return promise;
    }
    ```
4. Save your changes.
5. Create a URL or QR code to test `linkLaunchEvent`.
    1. Define a payload. For example, `{"name": "Test", "id": 123}`.
    2. Encode the payload in the simulator app browser's developer console using this JavaScript code.
        
        ```
        let payload = {"name":"Test","id":123} let encodedPayload = btoa(Array.from(new TextEncoder().encode(JSON.stringify(payload)),(byte) => String.fromCodePoint(byte)).join("")) let mobileLinkURL = `cgcloud://share?payload=${encodedPayload}` 
        ```
    3. Construct the mobile link URL with the encoded payload. For example, `cgcloud://share?payload=eyJuYW1lIjoiVGVzdCIsImlkIjoxMjN9`
6. To build your contracts, run `sf mdl build`.
7. Test the mobile link in a web browser.
    
    1. Navigate to the application dashboard in the simulator app.
    2. In the Developer console, select **Top**.
    3. Copy and run the `window.handleOpenURL(mobileLinkURL)` command to simulate the mobile link. For example,
        
        ```
        window.handleOpenURL('cgcloud://share?payload=eyJuYW1lIjoiVGVzdCIsImlkIjoxMjN9')
        ```
    
    Verify that a dialog box appears in the app showing the payload as text.
8. Test the QR code in the Consumer Goods mobile app.
    1. Use a tool to create a QR code for the payload URL.
    2. Open the user welcome page in the mobile app.
    3. Scan the QR code from the mobile app and verify that a dialog box appears in the app showing the payload as text.