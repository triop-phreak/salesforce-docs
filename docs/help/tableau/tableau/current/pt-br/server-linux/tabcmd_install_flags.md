---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8aa82e0607f273db9bd303e726a7009de0b2d04729877b289e23121f0c90fe81
title: Instalar switches e propriedades do tabcmd (Windows)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5515ea7ae27ba8ed3b41e84d57e3e29bc05c75a22cd18926008f054a957e32ac
description: Reference for install switches and properties for tabcmd on Windows.
---
[Pular para o conteúdo principal](#main-content)

# Instalar switches e propriedades do tabcmd (Windows)

**Observação:** O utilitário de linha de comando tabcmd versão 2.0 está disponível em [Tabcmd do Tableau](https://tableau.github.io/tabcmd). Essa nova versão permite executar comandos tabcmd no MacOS e Linux e autenticar usando tokens de acesso pessoal (PATs). A versão 2.0 é baseada em endpoints públicos disponíveis no Tableau Server Client (TSC) baseado em Python. Essa versão mais recente tem suporte limitado ao Tableau Server.

Você pode usar os seguintes switches ao instalar o Utilitário de linha de comando do Tableau Server (tabcmd) versão 2019.4.0 ou posteriores usando a linha de comando no Windows.

**Observação:** não há switches equivalentes para a versão Linux do instalador tabcmd.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Switch</td><td>Descrição</td><td>Comentários</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Execute a configuração para instalar, reparar ou desinstalar o tabcmd ou, com o <code>/layout</code>, crie uma cópia local completa do pacote de instalação no diretório especificado.</p></td><td>O padrão é instalar, exibir a interface do usuário e todos os prompts. Se nenhum diretório for especificado em uma nova instalação, <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code> será assumido.</td></tr><tr><td><code>/passive</code></td><td><p>Execute a Instalação com interface do usuário mínima e sem prompts.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Executar a instalação em modo totalmente silencioso e não supervisionado. Nenhuma interface do usuário ou prompts são exibidos.</p></td><td><p class="note"><b>Observação:</b> use <code>/silent</code> ou <code>/quiet</code>, mas não ambos.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Execute a Instalação sem reiniciar o Windows, mesmo que seja necessária uma reinicialização.</p></td><td><p class="note"><strong>Observação: </strong>em casos raros específicos, uma reinicialização não pode ser cancelada, mesmo quando essa opção é usada. Isso é mais provável quando uma reinicialização do sistema anterior foi ignorada, por exemplo, durante a instalação de outro software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Registrar informações no arquivos e caminho especificados.</p><p>Por padrão, os arquivos de registro são criados na pasta do usuário <code>%TEMP%</code>, com uma convenção de nomenclatura de <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Se nenhuma localização de arquivo for especificada, o arquivo de registro será gravado na pasta TEMP do usuário (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Verifique se há erros neste arquivo de registro, após a instalação.</p><p>Exemplo: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propriedades</td><td>Descrição</td><td>Comentários</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Aceita o Contrato de licença do usuário final (EULA). Necessário para uma instalação tranquila, silenciosa e passiva. 1 = aceita o EULA, 0 = não aceita o EULA.</td><td><p>Se não estiver incluído ao usar o <code>/passive</code>, <code>/silent</code> ou <code>/quiet</code>, a configuração falhará silenciosamente.</p><p>Se incluído, mas definido como 0, a instalação falha.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Instalar o tabcmd no local de instalação não padrão especificado.</td><td><p>Especifica a localização para instalar o tabcmd. Se não for usado, o tabcmd será instalado em <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Exemplo: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>