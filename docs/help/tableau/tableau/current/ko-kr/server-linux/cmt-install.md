---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18ac699380b0a2ba8fac88b4604b0304d349e8b52b464e5d7a45d78531d95bc6
title: Tableau Content Migration Tool 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b65609e7a92172f2ac4f1dd7b051f03e98813eb52d7adfffb6df0e54ef71749
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Content Migration Tool 설치

Tableau Content Migration Tool는 간단하고 쉽게 설치할 수 있습니다.

## 설치 요구 사항

Content Migration Tool 도구는 Windows 컴퓨터에서 실행되며 유효한 Advanced Management 라이선스로 Tableau Cloud 사이트 및 Tableau Server 19.3 이상에 연결할 수 있습니다. 호환되는 버전에 대한 자세한 내용은 [Tableau Content Migration Tool 시작하기](https://help.tableau.com/current/server-linux/ko-kr/cmt-getting-started.htm)을 참조하십시오.

Content Migration Tool을 설치할 컴퓨터는 아래의 요구 사항을 충족해야 합니다.

- Microsoft Windows 10 이상(x64)
- Intel Core i3 또는 AMD Ryzen 3(듀얼 코어)
- 4GB 이상 메모리
- 원본 및 대상 사이트에 연결할 수 있습니다. 두 사이트 모두에 유효한 [Advanced Management](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm) 라이선스가 있어야 콘텐츠를 마이그레이션할 수 있습니다.
- 2GB 이상 HDD. `\temp` 폴더가 있는 드라이브에는 마이그레이션 중인 모든 콘텐츠의 복사본을 단일 마이그레이션에 보관할 수 있도록 충분한 디스크 공간이 있어야 합니다. 모든 콘텐츠는 디스크에 로컬로 저장되며 마이그레이션이 완료되면 삭제됩니다.
- 응용 프로그램 및 해당 로그를 유지할 충분한 디스크 여유 공간이 있어야 합니다.

또한 Tableau Server가 REST API를 사용하도록 설정되어 있는지 확인합니다(사용이 기본값임). 이 설정을 확인하려면 `tsm configuration get -k api.server.enabled` 명령을 사용합니다. `true` 값이 반환되면 REST API를 사용하도록 설정된 것입니다. REST API를 사용하도록 설정하려면 `tsm configuration set` 명령을 사용합니다. 자세한 내용은 [api.server.enabled](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#rest_api_enabled)를 참조하십시오.

## Content Migration Tool 설치

Content Migration Tool를 설치하려면:

1. [Tableau Advanced Management](https://www.tableau.com/ko-kr/support/releases/server-management) 다운로드 페이지에서 사용 중인 Tableau Server 버전의 Content Migration Tool 설치 프로그램(`Tabcmt-64bit-<version>.exe`)을 다운로드합니다.
2. Content Migration Tool 설치 프로그램을 실행합니다.
    
    **참고:** Content Migration Tool 설치 프로그램을 실행하면 이전 버전이 덮어써집니다.
3. EULA를 읽은 후 I agree to the license terms and conditions를 선택하고 Install을 클릭합니다.
4. 사용자 계정 컨트롤 대화 상자가 열리면 Yes를 클릭하여 설치 프로그램이 변경할 수 있도록 허용합니다.

## Content Migration Tool 업그레이드

최신 버전의 Content Migration Tool로 업그레이드하면 새 버전에 포함된 최신 기능 및 수정 사항을 활용할 수 있습니다.

**중요:**

- Content Migration Tool 설치 프로그램을 실행하면 이전 버전이 덮어써집니다.
- Content Migration Tool는 이전 버전과 동시에 설치하는 것을 지원하지 않습니다.

Content Migration Tool을 업그레이드하려면:

1. Content Migration Tool이 설치된 컴퓨터에 로그온합니다. Content Migration Tool 인스턴스가 열려 있는 경우 마이그레이션 계획을 저장하고 응용 프로그램을 종료합니다.
2. [Content Migration Tool 설치](#install-cmt)에 나열된 단계에 따라 최신 설치 프로그램을 다운로드하고 업그레이드를 완료합니다.

## 명령줄에서 Content Migration Tool 설치

컴퓨터의 로컬 관리자인 경우 명령줄에서 Content Migration Tool을 설치할 수 있습니다.

### 스위치 설치

설치 프로그램의 명령줄에서 하나 이상의 스위치를 지정할 수 있습니다. 예를 들면 다음과 같습니다.

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>스위치</td><td>설명</td><td>댓글</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>설치 프로그램을 실행하여 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>을 설치, 복구, 제거하거나 <code>/layout</code>을 사용하여 지정된 디렉터리에서 설치 번들의 전체 로컬 복사본을 만듭니다.</p></td><td>기본값은 설치이며 UI&nbsp;및 모든 프롬프트를 표시합니다. 새로 설치 시 아무 디렉터리도 지정하지 않으면 <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code>가 가정됩니다. <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>가 이미 설치되어 있으면 설치 프로그램은 현재 설치와 동일한 위치를 전제로 합니다.</td></tr><tr><td><code>/passive</code></td><td><p>최소한의 UI를 사용하고 프롬프트 없이 설치 프로그램을 실행합니다.</p></td><td><code>/passive</code> 모드로 설치할 경우 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>가 자동으로 시작되지 않습니다. <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>을 시작하려면 응용 프로그램을 수동으로 엽니다.</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>완전 무인 자동 모드로 설치를 실행합니다. UI 또는 프롬프트를 표시하지 않습니다.</p></td><td><code>/silent</code> 또는 <code>/quiet</code> 모드로 설치할 경우 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>가 자동으로 시작되지 않습니다. <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>을 시작하려면 응용 프로그램을 수동으로 엽니다.<p class="note"><b>참고:</b> <code>/silent</code> 또는 <code>/quiet</code> 중 하나만 사용합니다(둘 모두는 안 됨).</p></td></tr><tr><td><code>/norestart</code></td><td><p>Windows 재시작이 필요한 경우에도 재시작하지 않고 설치 프로그램을 실행합니다.</p></td><td><p class="note"><strong>참고:</strong>&nbsp;드문 경우지만 이 옵션을 사용하는 경우에도 재시작을 억제하지 못할 수 있습니다. 이렇게 되는 이유는 대부분 이전 시스템 재시작(예: 다른 소프트웨어 설치 중의 재시작)을 건너뛰었기 때문입니다.</p></td></tr></tbody></table>

## 이 작업을 수행할 수 있는 사용자

컴퓨터에 대한 관리자 액세스 권한이 있는 사용자