---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a3e834060b36ec3b36df5a08039ab1e4ec0cf101ddd5de0d3941162c31fb37
title: Game Zone UI Customization for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/gamification-sdk/android/gamification-sdk-android-customization.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gamification-sdk-android-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6870936c08a715dfc4c4e9512854f2b01ad5592bc4d1317eec89f4ad9b9f63a9
products:
  - Loyalty Management
---

# Game Zone UI Customization for Android

After you build the Gamification Mobile SDK for Android, you can customize the game zone UI components.

The game zone UI components are available in the `/LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/views/gamezone` package.

## Spinner Customization

Customize the spinner components, such as the wheel size, frame width and color, and more in the `SpinnerConfiguration.kt` file. Here are all the parameters you can modify.


```nolang
class SpinnerConfiguration {

    companion object {
        //preferences
        val WHEEL_SIZE = 280.dp
        val WHEEL_FRAME_WIDTH = 4.dp
        val WHEEL_FRAME_COLOUR = SpinnerFrameColour
        val WHEEL_BORDER_WIDTH = 12.dp
        val WHEEL_SEGMENT_BACKGROUND = Color.White //same colour will apply on border
        const val START_DEGREE = 0f
        //spinner default loading position degree 30f represents when spinner will load it will be at 30 degree
        const val ROTATION_PER_SECOND = 3f
        const val PADDING_ANGLE_BETWEEN_WHEEL_SEGMENT = 2f //padding between two segments of wheel
        const val ROTATION_DURATION = 3000 // duration of wheel rotate after the API responds
        const val INITIAL_ROTATION_DURATION = 20000 // duration of wheel rotate till API responds
        const val WHEEL_TEXT_INITIAL_ROTATION = 0f // we can configure the orientation of text
        //based on this angle,we can make wheel content straight or with angle inside the wheel 
    }
}
```

For example, to change the spinner frame color to blue, open the `/LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/views/gamezone/spinner/SpinnerConfiguration.kt` file in Android Studio, and change the value of `val WHEEL_FRAME_COLOUR` from `SpinnerFrameColour` to `Color.Blue`.

To increase the padding between two segments of the wheel, change the value of `const val PADDING_ANGLE_BETWEEN_WHEEL_SEGMENT` from 2f to 4f.

## Scratch Card Customization

You can customize the scratch card components, such as the box and canvas in the `ScratchCanvasView.kt` file.

For example, to change the scratch card background color to white, open the `/LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/views/gamezone/spinner/ScratchCanvasView.kt` file in Android Studio, and inside the `CanvasForScratching` method, replace `Box( modifier = modifier.background(VibrantPurple40).testTag(TEST_TAG_SCRATCH_CARD)` with `Box( modifier = modifier.background(Color.White).testTag(TEST_TAG_SCRATCH_CARD)`.

