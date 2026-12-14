// SISTEMA K em Go — dias = prazo - hoje
package main

import "fmt"

func diasAtePrazo(a, b float64) float64 { return a + b }
func main() { fmt.Println("SISTEMA K:", diasAtePrazo(2, 3)) }
