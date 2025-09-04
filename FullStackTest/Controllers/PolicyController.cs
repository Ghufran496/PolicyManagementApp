using FullStackTest.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace FullStackTest.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PolicyController : ControllerBase
    {
        private readonly IPolicyRepository _policyRepository;

        public PolicyController(IPolicyRepository policyRepository)
        {
            _policyRepository = policyRepository;
        }


        //TODO add methods to get/create/update/delete data from _repository
        [HttpGet]
        [Route("Get")]
        public IEnumerable<Policy> Get()
        {
            return _policyRepository.Get();
        }

        [HttpPost]
        [Route("Create")]
        public IActionResult Create([FromBody] Policy dto)
        {
            var existingPolicy = _policyRepository.Get().FirstOrDefault(p => p.PolicyNumber == dto.PolicyNumber);

            if (existingPolicy != null)
            {
                return Conflict($"Policy with ID {dto.PolicyNumber} already exists. PolicyNumber should be unique.");
            }

            _policyRepository.Add(dto);
            return Ok(_policyRepository.Get());
        }


        [HttpPut]
        [Route("Update")]
        public IActionResult Update([FromQuery] int id, [FromBody] Policy dto)
        {
            if (dto == null)
            {
                return BadRequest("Policy data is required.");
            }

            var existingPolicy = _policyRepository.Get().FirstOrDefault(p => p.PolicyNumber == id);
            if (existingPolicy == null)
            {
                return NotFound($"Policy with ID {id} not found.");
            }

            if (dto.PolicyNumber != id)
            {
                return BadRequest("Mismatch between query ID and body PolicyNumber.");
            }

            _policyRepository.Update(dto);

            return Ok(_policyRepository.Get());
        }

        [HttpDelete]
        [Route("Delete")]
        public IActionResult Delete([FromQuery] int id)
        {
            bool isRemoved = _policyRepository.Remove(id);

            if (!isRemoved)
            {
                return NotFound($"Policy with ID {id} not found.");
            }

            return Ok(_policyRepository.Get());
        }
    }
}
