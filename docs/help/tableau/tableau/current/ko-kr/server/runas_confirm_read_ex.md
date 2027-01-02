---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 340139dd3f2bb95e1e4c2087afa133e79dcb1b7390e4c1cf8721d7c1b8cc0670
title: 폴더 사용 권한 확인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86233b9f1cd2c38c94d3d0871452a7346a5e661a3d667094717ce77a1fc8ed7c
description: Understand folder permissions required by the Run As service account.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 폴더 사용 권한 확인

Tableau Server 서비스가 실행되는 계정을 '서비스 계정' 서비스 계정이라고 합니다. '서비스 계정' 서비스 계정에는 Windows 컴퓨터의 특정 폴더 리소스에 대한 사용 권한이 필요합니다.

이 항목의 내용:

- '서비스 계정' 서비스 계정에 필요한 사용 권한 고려
- 기본 위치가 아닌 위치에 Tableau Server를 설치하는 것에 대한 정보
- TSM을 사용하여 기존 '서비스 계정' 서비스 계정에 사용 권한을 다시 적용하는 방법

이 항목에서는 Windows가 설치된 드라이브를 _시스템 드라이브_라고 합니다. 시스템 드라이브는 Windows 환경 변수 `%WINDIR%`에 해당합니다. Tableau Server가 설치되어 있는 드라이브를 _설치 드라이브_라고 합니다.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>리소스</th><th>시스템 또는 설치 드라이브</th><th>파일 경로</th><th>필요한 사용 권한</th></tr><tr><td>폴더</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>읽기, 폴더 내용 나열</td></tr><tr><td>실행 파일</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>읽기 및 실행</td></tr><tr><td>드라이브 루트</td><td>install</td><td>와 같은 루트 <code>Local Disk (C:)</code></td><td>읽기, 폴더 내용 나열</td></tr><tr><td>폴더</td><td>install</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>수정</td></tr><tr><td>폴더</td><td>install(시스템 드라이브)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>수정</td></tr><tr><td>폴더</td><td>install(시스템 드라이브가 아닌 드라이브)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>수정</td></tr></tbody></table>

TSM에서 '서비스 계정' 서비스 계정을 업데이트한 경우 지정한 '서비스 계정' 서비스 계정의 Tableau 컴퓨터에 대한 폴더 사용 권한이 백그라운드 프로세스를 통해 구성됩니다.

시스템 드라이브의 기본 폴더(C:\\Program Files\\Tableau)에 설치하는 경우 폴더 사용 권한 구성이 Tableau Server 구성에서 '서비스 계정' 서비스 계정을 업데이트하면 폴더 사용 권한 구성이 TSM을 통해 처리됩니다. 이 시나리오의 경우 폴더 사용 권한을 확인하거나 변경할 필요가 없습니다. Tableau Server를 다른 드라이브에 설치하는 경우 일부 사용 권한을 수동으로 구성해야 합니다.

## 기본 위치가 아닌 위치에 설치

다른 드라이브의 기본 위치가 아닌 다른 위치에 Tableau Server를 설치하려는 경우 '서비스 계정' 서비스 계정 및 미리 정의된 로컬 계정(네트워크 서비스 로컬 서비스 및 시스템)에서 설치 폴더에 대한 사용 권한을 구성해야 합니다.

다음 표에서는 Tableau Server를 기본 위치가 아닌 위치에 설치하는 경우 적용되는 사용 권한에 대해 설명합니다. 이러한 모든 사용 권한은 설치 폴더에 설정되며 설치 폴더의 하위 폴더 및 파일에 상속됩니다. 이러한 사용 권한은 Tableau 설치 프로그램을 통해 구성되며 Tableau Server를 새 버전으로 업그레이드할 때마다 다시 구성됩니다. 이러한 폴더의 사용 권한을 변경하면 기능이 손상될 수 있습니다.

Tableau Server에서 사용되는 다양한 계정에 대한 자세한 내용은 [Windows 계정 및 사용 권한](https://help.tableau.com/current/server/ko-kr/security_windows_accounts_perms.htm)을 참조하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>이 계정에 대한 사용 권한 설정:</th><th>필요한 사용 권한</th></tr><tr><td>Tableau Server를 설치 및 업그레이드하는 데 사용되는 사용자 계정</td><td>모든 권한</td></tr><tr><td>TSM&nbsp;명령을 실행하는 데 사용되는 사용자 계정</td><td>모든 권한</td></tr><tr><td>시스템 계정</td><td>모든 권한</td></tr><tr><td>'서비스 계정' 서비스 계정, 네트워크 서비스 및 로컬 서비스</td><td>읽기 및 실행</td></tr></tbody></table>

## 폴더 사용 권한 다시 적용

일부 조직은 응용 프로그램 서버에 대한 사용 권한 및 계정을 표준화하기 위해 그룹 정책 또는 기타 시스템 관리 솔루션을 사용합니다. 조직이 그와 같은 솔루션을 실행하는 경우 '서비스 계정' 서비스 계정에 필요한 폴더 사용 권한을 수용하도록 시스템을 구성해야 합니다. '서비스 계정' 서비스 계정의 폴더 사용 권한이 변경된 경우 TSM을 사용하여 사용 권한을 다시 적용할 수 있습니다. 자세한 내용은 [기존 도메인 '서비스 계정' 서비스 계정을 다른 계정으로 변경](https://help.tableau.com/current/server/ko-kr/runas_acct.htm#Reapplyi)을 참조하십시오.