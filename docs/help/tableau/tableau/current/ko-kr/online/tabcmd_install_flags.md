---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 560df06c4615170dfbac18a5e964f79c6a2be3cce8277033abdfe51fee67f239
title: tabcmd의 설치 스위치 및 속성(Windows)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/ko-kr/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 611c8f341c4518b29f01919aaa099bc97ba2cf9f5dac265ed992aeeca39e98b7
description: Reference for install switches and properties for tabcmd on Windows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tabcmd의 설치 스위치 및 속성(Windows)

**중요:** 2024년 8월과 2025년 3월 사이에 Tableau Cloud 사이트가 Salesforce의 [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1)로 마이그레이션되었습니다. 마이그레이션으로 인해 tabcmd 1.0은 더 이상 지원되지 않습니다. 영향을 받지 않도록 가능한 한 빨리 tabcmd 2.0으로 마이그레이션할 계획을 세우십시오. 이 사용 중지로 인해 Tableau Server가 받는 영향은 없습니다.

**참고:** 대부분의 경우 Tableau Cloud에서는 tabcmd 명령줄 유틸리티 2.0(tabcmd 2.0)을 사용해야 합니다. Tabcmd 2.0은 [Tableau tabcmd](https://tableau.github.io/tabcmd)에서 사용할 수 있습니다. 이 새 버전을 사용하면 MacOS 및 Linux에서 tabcmd 명령을 실행하고 PAT(개인용 액세스 토큰)를 사용한 인증을 통해 MFA(다단계 인증)를 준수할 수 있습니다. 버전 2.0은 Python 기반 TSC(Tableau Server 클라이언트)에서 사용할 수 있는 공개 끝점에 구축됩니다.

Windows 명령줄에서 Tableau Server 명령줄 유틸리티(tabcmd) 버전 2019.4.0 이상을 설치할 때 다음 스위치를 사용할 수 있습니다.

**참고:** Linux 버전의 tabcmd 설치 프로그램에는 동등한 스위치가 없습니다.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>스위치</td><td>설명</td><td>댓글</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>설치 프로그램을 실행하여 tabcmd를 설치, 복구, 제거하거나 <code>/layout</code>을 사용하여 지정된 디렉터리에서 설치 번들의 전체 로컬 복사본을 만듭니다.</p></td><td>기본값은 설치이며 UI&nbsp;및 모든 프롬프트를 표시합니다. 새로 설치 시 아무 디렉터리도 지정하지 않으면 <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>가 가정됩니다.</td></tr><tr><td><code>/passive</code></td><td><p>최소한의 UI를 사용하고 프롬프트 없이 설치 프로그램을 실행합니다.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>완전 무인 자동 모드로 설치를 실행합니다. UI 또는 프롬프트를 표시하지 않습니다.</p></td><td><p class="note"><b>참고:</b> <code>/silent</code> 또는 <code>/quiet</code> 중 하나만 사용합니다(둘 모두는 안 됨).</p></td></tr><tr><td><code>/norestart</code></td><td><p>Windows 재시작이 필요한 경우에도 재시작하지 않고 설치 프로그램을 실행합니다.</p></td><td><p class="note"><strong>참고:</strong>&nbsp;드문 경우지만 이 옵션을 사용하는 경우에도 재시작을 억제하지 못할 수 있습니다. 이렇게 되는 이유는 대부분 이전 시스템 재시작(예: 다른 소프트웨어 설치 중의 재시작)을 건너뛰었기 때문입니다.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>지정된 파일 및 경로에 정보를 기록합니다.</p><p>기본적으로 로그 파일은 사용자의 <code>%TEMP%</code> 폴더에 <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>라는 명명 규칙을 사용하여 만들어집니다.</p></td><td><p>파일 위치가 지정되지 않으면 로그 파일이 사용자의 TEMP 폴더(<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>)에 기록됩니다. 설치 후 이 로그 파일에서 오류를 확인하십시오.</p><p>예: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>속성</td><td>설명</td><td>댓글</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>EULA(최종 사용자 사용권 계약)에 동의합니다. quiet, silent 및 passive 설치에 필요합니다. 1 = EULA에 동의, 0 = EULA에 동의하지 않음.</td><td><p><code>/passive</code>, <code>/silent</code> 또는 <code>/quiet</code>를 사용할 때 이 스위치가 없으면 설치가 실패합니다.</p><p>포함되어 있지만 0으로 설정된 경우에도 설치가 실패합니다.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>tabcmd를 지정된 기본 위치가 아닌 설치 위치에 설치합니다.</td><td><p>tabcmd를 설치할 위치를 지정합니다. 사용하지 않으면 tabcmd가 <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code>에 설치됩니다.</p><p>예: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>