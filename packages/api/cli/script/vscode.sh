#!/usr/bin/env bash
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

ARGS=$@
ARGS=${ARGS// /\~ \~}

node $DIR/../../../@linked-helper/electron-forge-cli/dist/electron-forge-start --vscode -- \~$ARGS\~
