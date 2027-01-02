---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a7f75fd0242a0bf54d9944aabde79be6280b4574d01d00721dd631454943d05
title: Verifiera mappbehörigheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d58b2b144e7c7fec02ef2842461243e0bbb587acf84d265fb14d8325d87bc017
description: Understand folder permissions required by the Run As service account.
---
[Hoppa till huvudinnehåll](#main-content)

# Verifiera mappbehörigheter

Kontot som Tableau Server\-tjänsten körs under kallas för Kör som tjänst-kontot. Kör som tjänst-kontot behöver behörighet till specifika mappresurser på Windows-datorn.

Detta ämne ger:

- En redovisning av de behörigheter som krävs av Kör som tjänst-kontot.
- Information om hur man installerar Tableau Server på platser som inte är standard.
- Hur man återanvänder behörigheter på ett befintligt Kör som tjänst-konto med TSM.

Det här ämnet hänvisar till hårddisken där Windows är installerat som _systemdisken_. Systemdisken är likvärdig med Windows miljövariabel, `%WINDIR%`. Disken där Tableau Server är installerad kallas _installationsdisken_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Resurs</th><th>System- eller installationsdisk</th><th>Filsökväg</th><th>Behörigheter som krävs</th></tr><tr><td>mapp</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Läs och visa en lista över mappens innehåll</td></tr><tr><td>körbar fil</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Läs och kör</td></tr><tr><td>Hårddiskrot</td><td>installera</td><td>rot, till exempel <code>Local Disk (C:)</code></td><td>Läs och visa en lista över mappens innehåll</td></tr><tr><td>mapp</td><td>installera</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modifiera</td></tr><tr><td>mapp</td><td>Installera (på systemdisk)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modifiera</td></tr><tr><td>mapp</td><td>Installera (på icke-systemdisk)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modifiera</td></tr></tbody></table>

När du uppdaterar Kör som tjänst-kontot i TSM konfigurerar en bakgrundsprocess mappbehörigheterna på Tableau-datorn för det Kör som tjänst-konto du anger.

I det här fallet, när du installerar på systemenheten i standardmappen (C:\\Program Files\\Tableau), hanteras konfigurationen av mappbehörigheter av TSM. I detta scenario behöver du inte verifiera eller ändra några mappbehörigheter. Om du installerar Tableau Server på en annan enhet måste du konfigurera vissa behörigheter manuellt.

## Installera på en plats som inte är standard

Om du installerar Tableau Server på en plats som inte är standard på en annan enhet måste du konfigurera behörigheter i installationsmappen för Kör som tjänst-kontot samt de fördefinierade lokala kontona: Nätverkstjänst, Lokal tjänst och System.

Följande tabell beskriver de behörigheter som tillämpas om du installerar Tableau Server på en plats som inte är standard. Alla dessa behörigheter gäller för installationsmappen och ärvs av undermappar och filer i installationsmappen. Dessa behörigheter konfigureras av Tableau Setup-programmet och konfigureras också om när du uppgraderar Tableau Server till en ny version. Att ändra behörigheter för dessa mappar kan försämra funktionaliteten.

Mer information om de olika konton som Tableau Server använder finns i [Windows-konton och behörigheter](https://help.tableau.com/current/server/sv-se/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Ange behörigheter för det här kontot:</th><th>Behörigheter som krävs</th></tr><tr><td>Det användarkonto som används för att installera och uppgradera Tableau Server</td><td>Fullständig kontroll</td></tr><tr><td>Det användarkonto som används för att köra TSM-kommandon</td><td>Fullständig kontroll</td></tr><tr><td>Systemkonto</td><td>Fullständig kontroll</td></tr><tr><td>Kör som tjänst-konto, nätverkstjänst och lokal tjänst</td><td>Läs och kör</td></tr></tbody></table>

## Tillämpa mappbehörigheter igen

I vissa organisationer används en grupprincip eller andra systemhanteringslösningar för att standardisera behörigheter och konton på programservrar. Om din organisation använder en sådan lösning ska du konfigurera systemet så att det tillåter mappbehörigheterna som krävs av Kör som tjänst-kontot. Om mappbehörigheterna för Kör som tjänst-kontot har ändrats kan du använda TSM för att återanvända behörigheterna. Se [Ändra ett befintligt domänkonto för Kör som service till ett annat konto](https://help.tableau.com/current/server/sv-se/runas_acct.htm#Reapplyi)..