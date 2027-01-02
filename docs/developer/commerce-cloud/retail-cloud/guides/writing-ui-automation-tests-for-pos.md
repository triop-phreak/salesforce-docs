---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df5f7630fe260b0c89a04656de247473e5462d1d5b51da3c6f49c9934adf3a28
title: Writing UI Automation Tests for POS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/writing-ui-automation-tests-for-pos.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/writing-ui-automation-tests-for-pos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2b17f080a72a7e2915578dd1f777be2014ab53fe1b4f3e849c03751017d9160
products:
  - Retail
---
# Writing UI Automation Tests for POS

This article outlines the guidelines for customers interested in crafting their own automation test scripts to streamline testing scenarios. Our aim is to maintain a consistent approach to accessibility identifiers within the app for similar widgets.

## Prerequisites

To successfully execute UI Automation scripts with any chosen tool, the following prerequisites must be met:

- Acquisition of the IPA from the AppStore or install build from Testflight
- POS app version 9.8.1 or greater to ensure all UI elements within the POS app can be accurately identified.
- Bundle Id to use for the Testflight app: **com.psstore.beta.ios**

## Certified Tools

Point of Sale has certified the following tools for UI automation:

**XCUITests**

This is the tool used by the Point of Sale dev team for UI automation testing.

### Appium

Highlighted for its ability to efficiently recognize and interact with the App UI Elements, as demonstrated by the below Appium Inspector screenshots.

Detailed Setup Instructions [here](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/appium-setup-for-pos-ui-automation-testing.html)

![writing-ui-automation-tests-for-pos-sc1.png](https://developer.salesforce.com/docs/media/retail-cloud/writing-ui-automation-tests-for-pos-sc1.png)

## Known Issues

The POS app cannot be bootstrapped on a Simulator as you require camera to scan the activation QR Code for your merchant.

## POS App UI

The POS app UI is crafted from two main sources: layouts generated from CMS and native screens directly implemented within the app. Both avenues employ UI elements. This section details the UI elements from these distinct sources, focusing on their identification for UI automation purposes.

Each UI element is assigned a unique identifier, facilitating their identification and interaction during automation processes.

To distinguish these elements effectively, they are tagged with accessibility identifiers. We employ specific strategies to determine these identifiers; expect this list of strategies to expand as our team further optimizes the accessibility identifier heuristics.

## Native UI Screens

This section discusses the native UI screens. UI elements found here are also present in the Layout UI, though it's important to note that Layout UI elements feature dynamic accessibility identifiers. More details on this are provided in the Layout Elements section.

## UI Elements

| **Element**             | **Identifier Pattern**                          | **Example**                                                                     |
| ----------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------- |
| UIBarButtonItem         | <Function>BarButton                             | HomeBarButton, ToggleCameraBarButton                                            |
| UISwitch                | <Function>Switch                                | BillingSameAsShippingSwitch, SaveToProfileSwitch                                |
| UIButton                | <Function>Button                                | SelectButton, EditCustomProductButton                                           |
| UITableViewCell         | For list of cells: <Function>Cell-Index         | AlterationOptionsCell-1, OrderEntityCell-1                                      |
|                         | For individual cells or headers: <Function>Cell | SummaryCell, TransferDestinationCell                                            |
| UITextField             | <Function>Field                                 | ActualCashInDrawerField, CouponCodeField                                        |
| UITextView              | <Function>View                                  | AssociateDetailsView, -AdditionalFeedbackMessageView                            |
| UISegmentedControl      | <Function>Control                               | FulfillmentTypeControl, StoreAnalyticsTimePeriodControl                         |
| UIPickerView            | <Function>Picker                                | AnalyticsTimePeriodPicker, PaymentMethodPicker                                  |
| UIDatePicker            | <Function>DatePicker                            | StoreAnalyticsDatePicker, GenericDatePicker                                     |
| UIPageControl           | <Function>PageControl                           | LaunchImagesPageControl, ProductImagesPageControl                               |
| UIActivityIndicatorView | <Function>ActivityIndicator                     | FetchOrderHistoryActivityIndicator, CheckPSBackendConnectivityActivityIndicator |
| UISearchBar             | <Function>SearchBar                             | LayoutSearchBar, StoreSearchBar                                                 |

## Layout Elements

| **Element**                                                                                                                                                 | **Identifier Pattern**                                                                                                                                                                                                                                                        | **Example (9.8.1 and onwards)**                                                                                                                                                                          | **Example (prior to 9.8.1)**                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout Cells (these are views in landing screens of tabs that are used to navigate to other functionality in the app like tills, search, clienteling, etc.) | <Deeplink>Cell                                                                                                                                                                                                                                                                | 1. ProductSearchCell<br>2. CustomerSearchCell<br>3. ExpressCheckoutCell<br>4. CashPickupCell<br>5. VendorReturnCell                                                                                      | 1. productSearch/listStyle=grid&preselectedVariantOptions=Color&productQuery=%2A&showControls=true&sort=<br>2. storeCRM<br>3. scanToCart<br>4. currentDrawer/pickup<br>5. vendorReturn/vendorreturn                                 |
| Layout Cells (that point to other layouts)                                                                                                                  | LayoutCell-<Function><br><br>**Note:** Function is derived from the **Alt Text for ADA** defined in the CMS for this layout. Since a layout can be a hosting view for any functionality, these have to be derived from CMS configs and are bound to change if updated on CMS. | 1. LayoutCell-StyleQuiz<br>2. LayoutCell-BOPISBOFISOrders                                                                                                                                                | 1. Style Quiz<br>2. BOPIS & BOFIS Orders                                                                                                                                                                                            |
| Layout-Driven Text Fields / Pickers                                                                                                                         | <Function>Field<br><br>**Note:** These are generated from CMS and the app makes a best attempt to keep this consistent with similar fields throughout the app. However, if configured with a custom field, we will add it to the **accessibilityId**.                         | 1. UsernameField<br>2. PasswordField<br>3. FirstNameField<br>4. FirstNameField                                                                                                                           | 1. UseridField<br>2. PasswordField<br>3. FirstnameField<br>4. Profile.FirstnameField                                                                                                                                                |
| Layout Drive Text Fields (multiline)                                                                                                                        | <Function>View                                                                                                                                                                                                                                                                | NotesView                                                                                                                                                                                                | Order.NotesView                                                                                                                                                                                                                     |
| Layout Driven Buttons                                                                                                                                       | <ButtonAction>Button<br><br>**Note:** This is the button action defined in CMS. If **Button Action** is missing, we will derive this from the deep link configured for the button.                                                                                            | 1. SignUpButton<br>2. SkipcustomerloginButton<br>3. PrintReceiptButton                                                                                                                                   | 1. SignupButton<br>2. SkipcustomerloginButton<br>3. NoneButton                                                                                                                                                                      |
| Layout Driven Checkboxes                                                                                                                                    | <Function>Toggle                                                                                                                                                                                                                                                              | 1. CheckButton<br>2. CheckButton<br>3. isPickupForAllItems                                                                                                                                               | 1. NewslettersignupToggle<br>2. TermsToggle<br>3. IspickupforallitemsToggle                                                                                                                                                         |
| Hamburger Menu Items                                                                                                                                        | <Deeplink>                                                                                                                                                                                                                                                                    | 1. AdvancedCartOptions<br>2. SuspendedCarts<br>3. SuspendedCarts-Customer-Current<br>4. QuoteLookup<br>5. QuoteLookup-Customer-Current<br>6. StoreSearch<br>7. SwitchCardReader<br>8. More<br>9. Drawers | 1. advancedCartOptions<br>2. storeSavedCarts<br>3. storeSavedCarts<br>4. quoteLookup<br>5. quoteLookup<br>6. storeSearch<br>7. switchCardReader<br>8. unknown (a submenu for more items)<br>9. unknown (a submenu for drawer stuff) |

### Composite UI Views

In the POS app, there are various types of views, ranging from complex groupings like cart product lists to simpler lists, such as customer views. For these situations, top-level elements are indexed for easy access, for example, **InStoreCartProductCell-1** or **SelectAddressButton1**.

To interact with specific elements within these groups, such as a delete product button, you should reference the primary grouped view and then locate the desired element. It's not necessary to append an index prefix to every element within a group.

The example below adjusts the quantity of the second item in a cart and validates the change:

```javascript
func validateIncreaseProductQuantity() throws {
    let cartCell = TransactionElement.instoreProductCellTwo.element //"InStoreCartProductCell-2"
    let increaseQtyButton = cartCell.buttons[ "IncreaseProductQuantityButton"]
    increaseQtyButton.tap()

    let blockViewSpinner = CommonElement.blockViewSpinner.element
    XCTAssertTrue(testCaseInstance.waitForElementToDisappear(blockViewSpinner, 120), "Could not wait until checking for scanned product spinner disappears")
    let productQtyField = cartCell.textFields["QuantityField"]
    if let qtyValue = productQtyField.value as? String {
        XCTAssertEqual(qtyValue, "2", "Quantity increased successfully.")
    } else {
        XCTFail("No text field value")
    }
}
```

**note:** The above test case is written using XCUITest framework in Swift language.

### Waiting for Network Call

The POS app displays a spinner on the UI during network calls, which disappears once the call is complete. Test cases account for this by pausing until the spinner vanishes, ensuring the network activity has concluded. This behavior is demonstrated in the provided example.

```javascript
let blockViewSpinner = CommonElement.blockViewSpinner.element; //"BlockViewSpinner"
XCTAssertTrue(
  testCaseInstance.waitForElementToDisappear(blockViewSpinner, 120),
  "Could not wait until checking for scanned product spinner disappears",
);
```

### Hardware Peripherals

We cannot simulate hardware peripherals like card reader or printer to test the full functionality.

**Cash Drawer** - Set the test register Cash Drawer Mode to External if you don't want the register to wait for a physical drawer to be opened.

**Hardware Scanner** - We recommend using the Camera Scanner for automation. Work with your testing tool to see if they support simulating barcode scans.

## Tests

This section covers the essential aspects of creating and structuring UI automation tests for the POS app. It includes guidance on identifying UI elements, structuring test cases, and implementing best practices to ensure reliable and maintainable automation scripts.

### Process of Identification

The initial phase of writing UI automation involves identifying the specific UI screen and cataloging all its UI elements. With these elements identified, scripts can then be developed to interact with and manipulate the UI elements within that screen.

### Test Case Structure

Leverage a Test Management Tool to systematically create a test case for each unique ID in your suite. This approach facilitates the alignment and comparison of results with your existing test cases. Below is an example illustrating how we structured our test cases for scenarios involving cart screen interactions.

![writing-ui-automation-tests-for-pos-sc2.png](https://developer.salesforce.com/docs/media/retail-cloud/writing-ui-automation-tests-for-pos-sc2.png)

## Best Practices

- **Device Preparation:** Install the TestFlight app on your iOS device and enable it for your merchant account prior to testing. This eliminates the need for environment setup through test scripts. **NOTE**: If your automation tool is capable of scanning codes via device camera, you can indeed automate the bootstrapping and environment setup process.
- **App Environment:** Make sure to switch to staging environment and have this register created in our CMS before executing your tests. This should be a one time step. **NOTE**: If you are okay executing tests in production, this step is optional. This is left to the customer's choice
- **Till Management:** Reconcile the previous day's transactions and set up a new till early to prevent unexpected alert prompts during testing. This should be done daily or you can write scripts to do this first thing every day.
- **Minimize Coordinate Usage:** Avoid excessive reliance on coordinates for interacting with elements, as this practice can result in fragile tests.
- **Issue Reporting:** Immediately report any problems with element detection or inconsistency to the Point of Sale team for resolution.
