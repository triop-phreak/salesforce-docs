---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3ed94fcf88bd58a31d69d7cfbb3a4b4c5bde99cfceea003a06edfebb4888b89
title: Scan Multiple Barcodes (Legacy)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/barcodescanner/use-barcodescanner-scan-multiple-barcodes.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scan-multiple-barcodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f7c65d83db3a9b5d2de153f6e80b85f06f8ba127b5c5271dbe9af1b5968a67b
products:
  - Mobile App
---

# Scan Multiple Barcodes (Legacy)

To scan multiple barcodes in a single scanning session, use `resumeCapture()` to create a continuous scanning cycle that scans barcodes until the user clicks the **Cancel** button.

**important:** We recommend using the modern `scan()` and `dismiss()` API functions in your LWC scanning code to streamline your development experience. The legacy API functions `beginCapture()`, `resumeCapture()`, and `endCapture()` are still available, but will be retired in a future release. See [Understand BarcodeScanner Modern and Legacy APIs](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-scan-barcodes.md) for additional details.

Sometimes you want to scan many barcodes in a row, without requiring user interaction between scans. For example, when scanning a shelf of inventory, you might not want to stop after each item, or to click a **Scan** button for every item. In these cases, it can make more sense to click **Scan** once, and then scan barcodes repeatedly until done with all of the items. Implementing a continuous scanning cycle like this is slightly different from scanning a single item.

1.  Start a scanning session as usual, with `beginCapture()`.
2.  When the promise resolves, process the scanned barcode as usual, in the `then()` block.

    **note:** Processing the barcode can’t change the user interface, or require interacting with the user. That needs to wait until _after_ the scanning cycle completes.

3.  At the end of the `then()` block, call a new continue scanning function, which uses `resumeCapture()` to continue the current scanning session.
4.  Call `endCapture()` at the end of the `catch()` block, instead of in the `finally()` block.
5.  When the user clicks **Cancel** to end the scanning session, `BarcodeScanner` returns a `BarcodeScannerError` object with a `code` property value of `userDismissedScanner`. Handle cancellation and actual errors in the `catch()` block.

## Single Scan vs. Continuous Scan

The core scanning lifecycles for single scans and continuous scanning are similar, but different enough that it’s worth comparing the two.

**Single Scan**

```javascript
singleScanner
  .beginCapture(scanningOptions)
  .then((scannedBarcode) => this.processScannedBarcode(scannedBarcode))
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    singleScanner.endCapture();
  });
```

**Continuous Scan**

```javascript
sessionScanner.beginCapture(scanningOptions)
    .then((scannedBarcode) =>
        this.processScannedBarcode(scannedBarcode)
        this.continueScanning();
    )
    .catch((error) => {
        console.error(error);
        sessionScanner.endCapture();
    });

```

There are two significant differences to note.

- The continuous scanning `then()` block has a call to a new function, `continueScanning()`. See the **Continue a Scanning Session** section.
- The call to `endCapture()` is made in the `finally()` block for the single scan, but is called in the `catch()` error handling block for continuous scanning. See the **End Capture for Continuous Scanning** section.

## Continue a Scanning Session

In the preceding code comparison, the technique of continuing a scanning session was hidden behind the new line, a call to `continueScanning()`. Here’s an example of that function.

```javascript
continueScanning() {
    this.sessionScanner.resumeCapture()
    .then((scannedBarcode) => {
        this.processScannedBarcode(scannedBarcode);
        this.continueScanning();
    })
    .catch((error) => {
        this.processError(error);
        this.sessionScanner.endCapture();
    });
}

```

This code should look familiar; it’s nearly identical to the earlier `beginCapture()` example for continuous scanning. There‘s only one difference: `continueScanning()` creates a promise chain by calling `sessionScanner.resumeCapture()`, while the earlier example called `sessionScanner.beginCapture()`. It might be obvious, but you only call `beginCapture()` _once,_ at the beginning of a scanning cycle.

While the difference in the code is minor, the difference in the flow of execution is significant. The scanning cycle begins in a promise chain created by `beginCapture()`, which executes **only once.** That initial promise resolves one of two ways:

- If the scan is successful, the barcode result is processed, and then the flow of control for the scanning cycle is handed off to `continueScanning()`.
- If the user clicks **Cancel**, or if there’s an error, the promise chain ends in the `catch()` error handling block, covered in the **End Capture for Continuous Scanning** section.

The promise chain in `continueScanning()` ends the same two ways, with one important difference. While the code is the same, after a successful scan it continues the scanning cycle by calling _itself_, creating a recursive loop that continues the scanning cycle until the user clicks **Cancel**, or there’s an error.

Whoops. Didn’t mean to scare you with that word, recursive. Yes, `continueScanning()` ends by calling itself, which makes it a recursive function. But this recursion is pretty simple—it’s just a loop, an event loop of sorts. The loop handles _scan-something_ events (in the `then()` block) until a _user-clicked-Cancel_ event comes along (in the `catch()` block), and then it ends. It might take a minute, but you can wrap your head around it.

The overall pattern here is the following:

- You begin a scanning cycle using `beginCapture()`.
- The promise resolution chain from `beginCapture()` ends in a call to `continueScanning()`, your own function.
- `continueScanning()` continues the existing scanning cycle by calling `resumeCapture()`, but is otherwise the same as the `beginCapture()` that started the cycle.
- The promise resolution chain in `continueScanning()` ends in a call to `continueScanning()`, creating a scanning cycle loop.
- The loop ends when the user clicks **Cancel**, `BarcodeScanner` rejects the promise with a `BarcodeScannerError`, and you call `endCapture()` in the error handling `catch()` block.

The code duplication between the `beginCapture()` and `resumeCapture()` promise chains is unfortunate, but unavoidable. Move as much processing code, such as the handling of a scanned barcode, into functions you can call from both chains. In the example here, `processScannedBarcode()` is a function that both promise chains use to handle a successful scan. See [BarcodeScanner Example—Continuous Scanning (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-continuous.md) for the complete sample, which includes that function’s implementation.

## End Capture for Continuous Scanning

In a continuous scanning session, the user scans items repeatedly until they’re out of items. Then they click the **Cancel** button to end the session. In code, `BarcodeScanner` handles cancellation by rejecting the promise, and returning a `BarcodeScannerError` to signal that the user canceled scanning. See [BarcodeScanner Example—Continuous Scanning (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-continuous.md) for how to distinguish between the user clicking **Cancel** and an actual error.

Importantly, clicking the **Cancel** button is the only way to end a continuous scanning session. This is in contrast to a single scan session, which can end with either a successful scan _or_ the **Cancel** button.

Because continuous scanning always ends with the **Cancel** button, and thus a `BarcodeScannerError`, we can call `endCapture()` in the error handling `catch()` block.

However, because a single scan might _not_ end in a `BarcodeScannerError`, the `catch()` block might never execute. So for a single scan, we put `endCapture()` in the `finally()` block, to make sure that, success or failure, it always gets called.

**See Also**

- [BarcodeScanner Example—Continuous Scanning (Legacy)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-barcodescanner-example-continuous.md)
