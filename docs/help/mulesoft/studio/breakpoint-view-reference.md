---
product: Studio
---

# Breakpoints View Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Mule Breakpoints** view displays all breakpoints defined in all the Mule projects opened in
Studio.

![Breakpoint elements highlighted in the Mule Breakpoints View](_images/breakpoints-view.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td><strong>Mute breakpoints</strong><br>Temporarily disables all breakpoints</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><strong>Disable error breakpoint</strong><br>Enables error breakpoints<br>Any event processor in the application becomes a breakpoint if it throws an error.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td><strong>Remove all breakpoints</strong><br>When selected, removes all breakpoints but doesn’t remove the event processors under the breakpoint</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td><strong>Remove breakpoint</strong><br>Removes the selected breakpoint</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td><strong>Conditional</strong><br>Sets the condition to evaluate for the selected breakpoint<br>The condition must be a <code>boolean</code>.</td></tr></tbody></table>

## See Also

- [Breakpoints](breakpoints-concepts)
