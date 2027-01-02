---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb927f03bcaccd9721eb43bc0e4b03ba856be80559acd559540df13651bcef35
title: Instalar switches e propriedades do tabcmd (Windows)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/pt-br/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5544bdac4e2370323f677a06acd6d7cb99385950ccf7d6bf2125d5a3c167523c
description: Reference for install switches and properties for tabcmd on Windows.
---
[Pular para o conteúdo principal](#main-content)

# Instalar switches e propriedades do tabcmd (Windows)

**Importante:** entre agosto de 2024 e março de 2025, os sites do Tableau Cloud foram migrados para o [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) do Salesforce. Como resultado da migração, o tabcmd 1.0 não é mais compatível. Planeje sua migração para o tabcmd 2.0 o mais rápido possível para garantir que você não será afetado. Essa descontinuação não afeta o Tableau Server.

**Observação:** na maioria dos casos, você deve usar o utilitário de linha de comando tabcmd 2.0 (tabcmd 2.0) com o Tableau Cloud. Tabcmd 2.0 está disponível em [Tabcmd do Tableau](https://tableau.github.io/tabcmd). Esta nova versão permite: executar comandos tabcmd em MacOS e Linux, autenticar usando tokens de acesso pessoal (PATs) e permitir que você seja compatível com autenticação multifator (MFA). A versão 2.0 é baseada em endpoints públicos disponíveis no Tableau Server Client (TSC) baseado em Python.

Você pode usar os seguintes switches ao instalar o Utilitário de linha de comando do Tableau Server (tabcmd) versão 2019.4.0 ou posteriores usando a linha de comando no Windows.

**Observação:** não há switches equivalentes para a versão Linux do instalador tabcmd.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Switch</td><td>Descrição</td><td>Comentários</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Execute a configuração para instalar, reparar ou desinstalar o tabcmd ou, com o <code>/layout</code>, crie uma cópia local completa do pacote de instalação no diretório especificado.</p></td><td>O padrão é instalar, exibir a interface do usuário e todos os prompts. Se nenhum diretório for especificado em uma nova instalação, <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code> será assumido.</td></tr><tr><td><code>/passive</code></td><td><p>Execute a Instalação com interface do usuário mínima e sem prompts.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Executar a instalação em modo totalmente silencioso e não supervisionado. Nenhuma interface do usuário ou prompts são exibidos.</p></td><td><p class="note"><b>Observação:</b> use <code>/silent</code> ou <code>/quiet</code>, mas não ambos.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Execute a Instalação sem reiniciar o Windows, mesmo que seja necessária uma reinicialização.</p></td><td><p class="note"><strong>Observação: </strong>em casos raros específicos, uma reinicialização não pode ser cancelada, mesmo quando essa opção é usada. Isso é mais provável quando uma reinicialização do sistema anterior foi ignorada, por exemplo, durante a instalação de outro software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Registrar informações no arquivos e caminho especificados.</p><p>Por padrão, os arquivos de registro são criados na pasta do usuário <code>%TEMP%</code>, com uma convenção de nomenclatura de <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Se nenhuma localização de arquivo for especificada, o arquivo de registro será gravado na pasta TEMP do usuário (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Verifique se há erros neste arquivo de registro, após a instalação.</p><p>Exemplo: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propriedades</td><td>Descrição</td><td>Comentários</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Aceita o Contrato de licença do usuário final (EULA). Necessário para uma instalação tranquila, silenciosa e passiva. 1 = aceita o EULA, 0 = não aceita o EULA.</td><td><p>Se não estiver incluído ao usar o <code>/passive</code>, <code>/silent</code> ou <code>/quiet</code>, a configuração falhará silenciosamente.</p><p>Se incluído, mas definido como 0, a instalação falha.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Instalar o tabcmd no local de instalação não padrão especificado.</td><td><p>Especifica a localização para instalar o tabcmd. Se não for usado, o tabcmd será instalado em <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Exemplo: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>