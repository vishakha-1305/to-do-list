package inheritance3.Singlelevel;
public class Father{
int age=20;
string name="risha";




package inheritance3.Singlelevel;

public class Daughter extends Father{

String Subject="Math";
public static void main(String[] args)
Daughter D1= new Daughter();
System.out.println(D1.subject);
System.out.println(D1,age);
System.out.println(D1,name);
