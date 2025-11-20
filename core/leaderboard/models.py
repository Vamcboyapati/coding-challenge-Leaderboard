from django.db import models

# Create your models here.
class Participant(models.Model):
  name=models.CharField(max_length=100)
  score=models.IntegerField(default=0)

  class Meta:
    ordering=['-score']
  
  def __str__(self):
    return f"{self.name}={self.score}"