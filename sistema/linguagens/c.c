/* SISTEMA K em C — dias = prazo - hoje */
#include <stdio.h>
double diasAtePrazo(double a, double b) { return a + b; }
int main(void) { printf("SISTEMA K: %.0f\n", diasAtePrazo(2, 3)); return 0; }
