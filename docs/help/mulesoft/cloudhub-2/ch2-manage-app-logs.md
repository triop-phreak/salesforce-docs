---
product: CloudHub 2.0
---

# Managing App Logs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Logging is available for apps deployed to both shared and private spaces.

If your organization has a Titanium subscription, you can use Anypoint Monitoring for more advanced
searching and log management. For more information, see
[Anypoint Monitoring Overview](../monitoring/).

## Configure Logging for the App

Logging is enabled by default for apps deployed to CloudHub 2.0.

### Disable or Enable Logging

To disable or reenable logging for the app:

1.  Click the **Monitoring** tab.

2.  Deselect or select the **Forward application logs to Anypoint Platform** option.

3.  Click **Apply Changes**.

If you disable logging, the **Logs** heading still appears in the Runtime Manager navigation menu,
but application logs are not collected.

### Configure Log Levels and Categories

To configure additional log levels and categories to include in logs:

1.  Click the **Monitoring** tab.

2.  Select the log level:

    - **INFO**: Informative messages

    - **DEBUG**: Debugging messages

    - **WARNING**: Warning messages

    - **ERROR**: Error messages, such as when an exception occurs

    - **FATAL**: Fatal messages for when an application fails

3.  Optionally, set the log level for specific a Java package class by selecting the log level,
    entering the `package.name`, and pressing the Enter key.

4.  Click **Apply Changes**.

> [!NOTE] Changing the log level and clicking **Apply Changes** restarts the application.

## See Also

- [Integrating with Your Logging System Using Log4j](ch2-integrate-log-system)

- [Viewing Log Data for Deployed Apps](ch2-view-logs)

- [Anypoint Monitoring Overview](../monitoring/)
