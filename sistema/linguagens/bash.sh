#!/usr/bin/env bash
# SISTEMA K em Bash — dias = prazo - hoje
diasateprazo() { echo $(( $1 + $2 )); }
echo "SISTEMA K: $(diasateprazo 2 3)"
