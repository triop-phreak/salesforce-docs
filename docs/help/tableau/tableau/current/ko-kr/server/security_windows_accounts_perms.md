---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25f7b1d58b72f942f5caf72dad8aab3481acfa774952a6e682067450a513c51e
title: Windows 계정 및 사용 권한
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/ko-kr/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df49dffb7c271b7dd89eacfe1f7f80127cd6874536caa47f1b66a5413b32ce76
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Windows 계정 및 사용 권한

이 항목에서는 Tableau Server에서 사용되는 계정과 Tableau Server 설치 프로그램에서 설정되는 폴더 사용 권한에 대해 설명합니다.

## 계정

Tableau Server에서 다음 계정이 사용됩니다.

**로컬 관리자 계정**: Tableau Server를 설치하는 데 사용하는 계정은 로컬 관리자 그룹의 멤버여야 합니다. TSM 명령을 실행하거나 TSM 웹 UI에 액세스하려면 계정이 로컬 관리자 그룹의 멤버여야 합니다. [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm)을 참조하십시오.

**'서비스 계정' 서비스 계정**: 많은 서비스가 '서비스 계정' 서비스 계정으로 구성된 계정으로 실행됩니다. 기본적으로 네트워크 서비스 계정은 '서비스 계정' 서비스 계정으로 구성됩니다. 그러나 Tableau Server가 Active Directory의 리소스에 액세스해야 하는 경우 Active Directory 사용자 계정을 사용하도록 '서비스 계정' 서비스 계정을 구성해야 합니다. '서비스 계정' 서비스 계정의 도메인 사용자 계정을 지정하면 Tableau Server가 지정된 사용자 계정의 로컬 컴퓨터에 대한 적절한 사용 권한을 구성합니다. 계정은 로컬 관리자 그룹의 멤버가 아니어야 합니다. 자세한 내용은 ['서비스 계정' 서비스 계정](https://help.tableau.com/current/server/ko-kr/runas.htm)을 참조하십시오.

**네트워크 서비스**: 다음 서비스는 항상 네트워크 서비스로 실행됩니다.

- Tableau Server 조정 서비스
- Tableau Server 클라이언트 파일 서비스
- Tableau Server 관리 컨트롤러

**로컬 서비스**: 라이선스 서비스는 로컬 서비스 계정으로 실행됩니다.

**시스템**: Tableau Server 관리 에이전트 서비스는 시스템 계정으로 실행됩니다. 관리 에이전트 서비스는 서비스 설치, 구성 및 모니터링을 담당합니다.

## 사용 권한

Windows는 각 하드 드라이브의 루트에 기본 사용 권한을 할당합니다. 이러한 사용 권한은 하위 폴더 및 파일에 상속되도록 설정됩니다. 기본 설치의 경우 Tableau Server 기능은 다음 사용 권한 모델을 사용합니다.

- 로컬 관리자 그룹: 이 그룹에는 컴퓨터의 모든 디렉터리에 대한 모든 사용 권한이 부여됩니다. 시스템 계정은 암시적으로 로컬 관리자 그룹에 속합니다. 이전 섹션에서 언급한 바와 같이, TSM을 설치하고 실행하는 데 사용하는 계정에는 로컬 관리자 그룹의 멤버 자격에 의해 부여된 대로 컴퓨터에 대한 전체 액세스 권한이 있어야 합니다. 그러나 Tableau Server를 설치한 후 TSM 관리를 위한 Windows 그룹을 지정할 수 있습니다. 자세한 내용은 [사용자 지정 TSM 관리 그룹 구성](https://help.tableau.com/current/server/ko-kr/security_tsm_admin_group.htm)을 참조하십시오.
- 로컬 사용자 그룹에는 읽기 및 실행 사용 권한이 부여됩니다. '서비스 계정' 서비스 계정으로 지정하는 계정은 로컬 사용자 그룹의 멤버여야 합니다. 네트워크 서비스 및 로컬 서비스는 암시적으로 로컬 사용자 그룹에 속합니다.

사용자 지정 설치에서 디렉터리 구조가 구현되는 방법에 대한 자세한 내용은 [설치 전 수행할 작업...](https://help.tableau.com/current/server/ko-kr/requ.htm#Non-defa)를 참조하십시오.