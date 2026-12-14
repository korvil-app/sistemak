// SISTEMA K em C# — dias = prazo - hoje
using System;
class Program {
  static double diasAtePrazo(double a, double b) => a + b;
  static void Main() => Console.WriteLine($"SISTEMA K: {diasAtePrazo(2, 3)}");
}
